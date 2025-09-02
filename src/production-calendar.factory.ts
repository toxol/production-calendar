import type { ProductionCalendar } from "./production-calendar";
import { FileCalendarDataLoader } from "./data-loader";
import { ProductionCalendarImpl } from "./production-calendar";

export class ProductionCalendarFactory {
  /**
   * Создает календарь из файла
   */
  static async createFromFile(filePath: string): Promise<ProductionCalendar> {
    const dataLoader = new FileCalendarDataLoader(filePath);
    const calendarData = await dataLoader.load();
    return new ProductionCalendarImpl(calendarData);
  }
}
