import { IApiService } from '@/data/contracts/IApiService';
import { IStudentTimesheetRequest, IStudentTimesheetResponse, IClass, IClassStatus } from '@/types/interfaces';

// Façade Pattern: Provides simplified interface to complex subsystem
export class TimesheetFacade {
  private apiService: IApiService;

  constructor(apiService: IApiService) {
    this.apiService = apiService;
  }

  async fetchStudentTimesheet(studentId: string): Promise<IStudentTimesheetResponse> {
    const request: IStudentTimesheetRequest = {
      studentId: studentId.trim(),
    };

    if (!request.studentId) {
      throw new Error('Student ID is required');
    }

    return await this.apiService.getStudentTimesheet(request);
  }

  getClassStatus(classes: IClass[]): IClassStatus[] {
    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes(); // Convert to minutes
    const currentDate = now.toISOString().split('T')[0];

    const classStatuses: IClassStatus[] = classes.map((cls) => {
      const classDate = cls.date;
      const [startHour, startMinute] = cls.startTime.split(':').map(Number);
      const [endHour, endMinute] = cls.endTime.split(':').map(Number);
      const startTime = startHour * 60 + startMinute;
      const endTime = endHour * 60 + endMinute;

      // Check if class is today
      if (classDate === currentDate) {
        if (currentTime >= startTime && currentTime <= endTime) {
          return { class: cls, status: 'current' };
        } else if (currentTime < startTime) {
          // Check if this is the next class
          const upcomingClasses = classes.filter(
            (c) =>
              c.date === currentDate &&
              (parseInt(c.startTime.split(':')[0]) * 60 + parseInt(c.startTime.split(':')[1])) > currentTime
          );
          const sortedUpcoming = upcomingClasses.sort(
            (a, b) =>
              parseInt(a.startTime.split(':')[0]) * 60 +
              parseInt(a.startTime.split(':')[1]) -
              (parseInt(b.startTime.split(':')[0]) * 60 + parseInt(b.startTime.split(':')[1]))
          );
          if (sortedUpcoming.length > 0 && sortedUpcoming[0].id === cls.id) {
            return { class: cls, status: 'next' };
          }
          return { class: cls, status: 'upcoming' };
        } else {
          return { class: cls, status: 'past' };
        }
      } else {
        // Future date
        const classDateObj = new Date(classDate);
        if (classDateObj > now) {
          return { class: cls, status: 'upcoming' };
        } else {
          return { class: cls, status: 'past' };
        }
      }
    });

    return classStatuses;
  }
}

