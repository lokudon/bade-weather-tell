export const CITIES = [
  { name: "Kathmandu", country: "Nepal", lat: 27.7172, lon: 85.3240 },
  { name: "Tokyo", country: "Japan", lat: 35.6762, lon: 139.6503 },
  { name: "London", country: "United Kingdom", lat: 51.5072, lon: -0.1276 },
  { name: "New York", country: "United States", lat: 40.7128, lon: -74.0060 },
  { name: "Sydney", country: "Australia", lat: -33.8688, lon: 151.2093 },
];
export function decodeWeatherCode(c) {
  if (c === 0) return "Clear Sky";
  if ([1, 2, 3].includes(c)) return "Partly Cloudy";
  if ([45, 48].includes(c)) return "Foggy";
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(c)) return "Rainy";
  if ([71, 73, 75, 77, 85, 86].includes(c)) return "Snowy";
  if ([95, 96, 99].includes(c)) return "Thunderstorm";
  return "Overcast";
}
