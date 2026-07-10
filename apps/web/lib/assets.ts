export function asset(path: string): string {
  const normalized = path.replace(/^\//, "");
  return `/${normalized}`;
}
