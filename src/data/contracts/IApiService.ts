import { IStudentTimesheetRequest, IStudentTimesheetResponse } from '@/types/interfaces';

// Strategy Pattern: Contract interface
export interface IApiService {
  getStudentTimesheet(request: IStudentTimesheetRequest): Promise<IStudentTimesheetResponse>;
}

