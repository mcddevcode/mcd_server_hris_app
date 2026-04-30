export function haversineDistance(lat1: number, lon1: number, lat2: number, lon2: number, radiusInMeter?: number): { distance: number; isWithinRadius: boolean } {
  const toRad = (deg: number): number => (deg * Math.PI) / 180;

  const R = 6371e3; // Earth radius in meters
  const φ1 = toRad(lat1);
  const φ2 = toRad(lat2);
  const Δφ = toRad(lat2 - lat1);
  const Δλ = toRad(lon2 - lon1);

  const a = Math.sin(Δφ / 2) ** 2 + Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  return {
    distance,
    isWithinRadius: radiusInMeter != null && !isNaN(radiusInMeter) ? distance <= radiusInMeter : false,
  };
}
