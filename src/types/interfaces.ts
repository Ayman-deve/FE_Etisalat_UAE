// Request and Response Interfaces

export interface IStudentTimesheetRequest {
  studentId: string;
}

export interface IStudentTimesheetResponse {
  studentId: string;
  studentName: string;
  classes: IClass[];
}

export interface IClass {
  id: string;
  name: string;
  date: string; // ISO date string
  startTime: string; // HH:mm format
  endTime: string; // HH:mm format
  dayOfWeek: string;
}

export interface IApiHeaders {
  sessionID: string;
  'Content-Type': string;
}

export interface IApiRequest {
  body: IStudentTimesheetRequest;
  headers: IApiHeaders;
}

export interface IClassStatus {
  class: IClass;
  status: 'current' | 'next' | 'upcoming' | 'past';
}

