const COORDINATE_PATTERN = /^-?\d+(\.\d+)?,-?\d+(\.\d+)?$/;

export function isValidCoordinateString(value: string): boolean {
  if (!COORDINATE_PATTERN.test(value.trim())) return false;
  const [lat, lng] = value.split(',').map(Number);
  return lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;
}

export function parseCoordinateString(
  value: string,
): { latitude: number; longitude: number } | null {
  if (!isValidCoordinateString(value)) return null;
  const [latitude, longitude] = value.split(',').map(Number);
  return { latitude, longitude };
}
