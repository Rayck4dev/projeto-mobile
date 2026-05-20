export interface NearbyMarket {
  id: number;
  name: string;
  lat: number;
  lon: number;
  distanceMeters: number;
}

function haversineDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
): number {
  const R = 6371000;

  const dLat = ((lat2 - lat1) * Math.PI) / 180;

  const dLon = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return Math.round(R * c);
}

export function formatDistance(meters: number): string {
  if (meters < 1000) {
    return `${meters} m`;
  }

  return `${(meters / 1000).toFixed(1)} km`;
}

export async function findNearbyMarkets(
  latitude: number,
  longitude: number,
  radiusMeters: number = 5000,
): Promise<NearbyMarket[]> {
  const query = `
    [out:json][timeout:25];
    (
      node["shop"="supermarket"](around:${radiusMeters},${latitude},${longitude});
      node["shop"="convenience"](around:${radiusMeters},${latitude},${longitude});
      node["shop"="grocery"](around:${radiusMeters},${latitude},${longitude});
      node["shop"="mini_market"](around:${radiusMeters},${latitude},${longitude});
      node["shop"="food"](around:${radiusMeters},${latitude},${longitude});
      node["amenity"="marketplace"](around:${radiusMeters},${latitude},${longitude});

      way["shop"="supermarket"](around:${radiusMeters},${latitude},${longitude});
      way["shop"="convenience"](around:${radiusMeters},${latitude},${longitude});
      way["shop"="grocery"](around:${radiusMeters},${latitude},${longitude});
      way["amenity"="marketplace"](around:${radiusMeters},${latitude},${longitude});
    );
    out center;
  `;

  const OVERPASS_URL = "https://overpass.kumi.systems/api/interpreter";

  try {
    const response = await fetch(OVERPASS_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain",
      },
      body: query,
    });

    if (!response.ok) {
      throw new Error(`Overpass API error: ${response.status}`);
    }

    const data = await response.json();

    console.log("OVERPASS RESPONSE:", JSON.stringify(data, null, 2));

    const markets: NearbyMarket[] = (data.elements ?? [])
      .map((el: any) => {
        const lat = el.lat ?? el.center?.lat;

        const lon = el.lon ?? el.center?.lon;

        if (!lat || !lon) {
          return null;
        }

        return {
          id: el.id,

          name:
            el.tags?.name ||
            el.tags?.["name:pt"] ||
            el.tags?.brand ||
            "Mercado",

          lat,
          lon,

          distanceMeters: haversineDistance(latitude, longitude, lat, lon),
        };
      })
      .filter(Boolean) as NearbyMarket[];

    markets.sort((a, b) => a.distanceMeters - b.distanceMeters);

    return markets;
  } catch (error) {
    console.warn("Erro ao buscar mercados proximos:", error);

    return [];
  }
}
