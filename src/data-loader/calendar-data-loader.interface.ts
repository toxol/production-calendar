import { ProductionCalendarData } from "../shared/production-calendar-data";

export interface CalendarDataLoader {
  load(): Promise<ProductionCalendarData>;
}
