import { CalendarDataLoader } from "./calendar-data-loader.interface";
import { ProductionCalendarData } from "../shared/production-calendar-data";
import * as fs from "fs/promises";

export class FileCalendarDataLoader implements CalendarDataLoader {
  constructor(private readonly filePath: string) {}

  async load(): Promise<ProductionCalendarData> {
    try {
      const fileContent = await fs.readFile(this.filePath, "utf-8");
      return JSON.parse(fileContent);
    } catch (error) {
      throw new Error(`Ошибка загрузки календарных данных: ${error}`);
    }
  }
}
