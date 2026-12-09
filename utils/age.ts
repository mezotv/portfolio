import type { BirthMoment } from "@/types/age";

export function getPreciseAge(now: number, birth: BirthMoment): number {
  const birthdayIn = (targetYear: number) =>
    Date.UTC(
      targetYear,
      birth.month,
      birth.day,
      birth.hour - birth.utcOffsetHours,
      birth.minute
    );
  let year = new Date(now).getUTCFullYear();
  if (now < birthdayIn(year)) {
    year -= 1;
  }
  const lastBirthday = birthdayIn(year);
  const nextBirthday = birthdayIn(year + 1);
  return (
    year - birth.year + (now - lastBirthday) / (nextBirthday - lastBirthday)
  );
}
