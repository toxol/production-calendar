export interface ProductionCalendar {
  getWorkingDaysInRange(start: Date, end: Date): Promise<number>;
}
