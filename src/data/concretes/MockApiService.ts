import { IApiService } from '../contracts/IApiService';
import { IStudentTimesheetRequest, IStudentTimesheetResponse, IClass } from '@/types/interfaces';
import { EncryptionUtil } from '@/utils/encryption';

// Strategy Pattern: Concrete implementation
export class MockApiService implements IApiService {
  private readonly mockData: Map<string, IStudentTimesheetResponse> = new Map();

  constructor() {
    this.initializeMockData();
  }

  private initializeMockData(): void {
    // Mock data for student 1
    const student1Classes: IClass[] = [
      {
        id: '1',
        name: 'Mathematics',
        date: new Date().toISOString().split('T')[0],
        startTime: '09:00',
        endTime: '10:30',
        dayOfWeek: new Date().toLocaleDateString('en-US', { weekday: 'long' }),
      },
      {
        id: '2',
        name: 'Physics',
        date: new Date().toISOString().split('T')[0],
        startTime: '11:00',
        endTime: '12:30',
        dayOfWeek: new Date().toLocaleDateString('en-US', { weekday: 'long' }),
      },
      {
        id: '3',
        name: 'Chemistry',
        date: new Date().toISOString().split('T')[0],
        startTime: '14:00',
        endTime: '15:30',
        dayOfWeek: new Date().toLocaleDateString('en-US', { weekday: 'long' }),
      },
    ];

    // Add tomorrow's classes
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowDate = tomorrow.toISOString().split('T')[0];
    const tomorrowDay = tomorrow.toLocaleDateString('en-US', { weekday: 'long' });

    student1Classes.push(
      {
        id: '4',
        name: 'Biology',
        date: tomorrowDate,
        startTime: '09:00',
        endTime: '10:30',
        dayOfWeek: tomorrowDay,
      },
      {
        id: '5',
        name: 'English',
        date: tomorrowDate,
        startTime: '11:00',
        endTime: '12:30',
        dayOfWeek: tomorrowDay,
      }
    );

    this.mockData.set('12345', {
      studentId: '12345',
      studentName: 'Ahmed Ali',
      classes: student1Classes,
    });

    // Mock data for student 2
    const student2Classes: IClass[] = [
      {
        id: '6',
        name: 'Computer Science',
        date: new Date().toISOString().split('T')[0],
        startTime: '08:00',
        endTime: '09:30',
        dayOfWeek: new Date().toLocaleDateString('en-US', { weekday: 'long' }),
      },
      {
        id: '7',
        name: 'Data Structures',
        date: new Date().toISOString().split('T')[0],
        startTime: '10:00',
        endTime: '11:30',
        dayOfWeek: new Date().toLocaleDateString('en-US', { weekday: 'long' }),
      },
      {
        id: '8',
        name: 'Algorithms',
        date: new Date().toISOString().split('T')[0],
        startTime: '13:00',
        endTime: '14:30',
        dayOfWeek: new Date().toLocaleDateString('en-US', { weekday: 'long' }),
      },
    ];

    this.mockData.set('67890', {
      studentId: '67890',
      studentName: 'Fatima Hassan',
      classes: student2Classes,
    });
  }

  async getStudentTimesheet(request: IStudentTimesheetRequest): Promise<IStudentTimesheetResponse> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Generate sessionID (encrypted timestamp + ID)
    const timestamp = Date.now();
    const sessionId = EncryptionUtil.encryptSessionId(timestamp, request.studentId);

    // Validate sessionID (in real scenario, this would be validated on server)
    const decrypted = EncryptionUtil.decryptSessionId(sessionId);
    if (!decrypted || decrypted.studentId !== request.studentId) {
      throw new Error('Invalid session ID');
    }

    // Get student data
    const studentData = this.mockData.get(request.studentId);
    if (!studentData) {
      throw new Error(`Student with ID ${request.studentId} not found`);
    }

    return studentData;
  }
}

