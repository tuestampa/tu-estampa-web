export function apiAsset(path: string): string {
  if (path.startsWith("http") || path.startsWith("https")) {
    return path;
  }

  return `http://localhost:3001/${path}`;
}
