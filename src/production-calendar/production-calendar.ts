import type { ProductionCalendarData } from "../shared/production-calendar-data";
import { ProductionCalendar } from "./production-calendar.interface";

export class DefaultProductionCalendar implements ProductionCalendar {
  constructor(private readonly calendar: ProductionCalendarData) {}

  public async getWorkingDaysInRange(start: Date, end: Date): Promise<number> {

    const result: Date[] = [];
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      result.push(new Date(d));
    }

    return result.reduce((count, date) => {
      const key = this.formatDate(date);
      if (!(key in this.calendar)) {
        throw new Error(`Календарь не содержит дату: ${key}`);
      }
      return this.calendar[key] ? count + 1 : count;
    }, 0);
  }

  private formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }
}
