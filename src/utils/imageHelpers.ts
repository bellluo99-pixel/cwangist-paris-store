export function isStudioImage(src: string): boolean {
  if (src.includes('editorial')) return false;
  return (
    src.includes('clay-mask') ||
    src.includes('bodywash-') ||
    src.includes('set-')
  );
}
