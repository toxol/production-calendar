import {ProductionCalendarFactory} from './src/index'
import * as path from "path";

async function main() {
  // Создаем календарь прямо из файла
  const calendarPath = path.join(__dirname, "production-calendar.json");
  const calendar = await ProductionCalendarFactory.createFromFile(calendarPath);
  
  // Используем календарь
  const startDate = new Date("2025-05-01");
  const endDate = new Date("2025-05-31");
  const workingDays = await calendar.getWorkingDaysInRange(startDate, endDate);
  
  console.log(`Рабочих дней в январе 2025: ${workingDays}`);
}

main();
