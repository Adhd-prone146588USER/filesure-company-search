/** Browser storage can be switched off, so every use must survive failing. */
export function read(key: string): string | null {
  try { return localStorage.getItem(key); } catch { return null; }
}
export function write(key: string, value: string): void {
  try { localStorage.setItem(key, value); } catch { /* the page works without it */ }
}
