const months =
  "January February March April May June July August September October November December".split(
    " ",
  );

/** "2026-12-03" becomes "3 December 2026". */
export function formatDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  return `${day} ${months[month - 1]} ${year}`;
}
