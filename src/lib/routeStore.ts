let lastPathname = "/";

export function setLastPath(path: string) {
  lastPathname = path;
}

export function getLastPath() {
  return lastPathname;
}
