export const EXPERIENCE_START = new Date(2024, 4, 1);

export function getYearsOfExperience(start: Date, now: Date = new Date()): string {
  const totalMonths =
    (now.getFullYear() - start.getFullYear()) * 12 +
    (now.getMonth() - start.getMonth()) -
    (now.getDate() < start.getDate() ? 1 : 0);
  const years = Math.floor((totalMonths / 12) * 10) / 10;
  return `${years.toFixed(1)}+`;
}
