export enum AttendanceStatus {
  CheckedOut,
  CheckedIn,
  OnBreak,
}

export interface AttendanceEvent {
  action: string;
  time: string; // Stored as ISO string
  duration?: number;
}

export interface DailyRecord {
  status: AttendanceStatus;
  checkInTime?: string; // Stored as ISO string
  checkOutTime?: string; // Stored as ISO string
  breakStartTime?: string; // Stored as ISO string
  totalBreakDuration: number;
  events: AttendanceEvent[];
}

export interface EmployeeData {
  [date: string]: DailyRecord;
}

export interface AllAttendanceData {
  [employeeName: string]: EmployeeData;
}
