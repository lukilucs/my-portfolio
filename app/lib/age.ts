// My birth date is private hahaha — just in case.
// I only use March 1st, 2004 to compute my age, not my real birthday.
const BIRTH_YEAR = 2004;
const BIRTH_MONTH = 3; // March
const BIRTH_DAY = 1;

export function calculateAge(now: Date = new Date()): number {
  let age = now.getFullYear() - BIRTH_YEAR;

  const currentMonth = now.getMonth() + 1; // getMonth() is zero-indexed
  const hasHadBirthday =
    currentMonth > BIRTH_MONTH ||
    (currentMonth === BIRTH_MONTH && now.getDate() >= BIRTH_DAY);

  if (!hasHadBirthday) age -= 1;

  return age;
}
