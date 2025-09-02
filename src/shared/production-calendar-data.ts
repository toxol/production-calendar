/**
 * Данные производственного календаря.
 * Ключ - дата в формате YYYY-MM-DD
 * Значение - true для рабочего дня, false для выходного/праздничного дня
 */
export type ProductionCalendarData = Record<string, boolean>;
