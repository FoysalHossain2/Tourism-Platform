import { Router, type Request, type Response } from "express";
import { env } from "../config/env";
import { Destination } from "../models/destination.model";

export interface NormalizedLocation {
  id: string;
  formattedAddress: string;
  name: string;
  city: string;
  state: string;
  country: string;
  countryCode: string;
  lat: number;
  lon: number;
  destinationId?: string;
}

const router = Router();
const CACHE_TTL_MS = 60 * 60 * 1000;
const locationCache = new Map<string, { expiresAt: number; results: NormalizedLocation[] }>();

interface GeoapifyProps {
  place_id?: string;
  formatted?: string;
  name?: string;
  address_line1?: string;
  city?: string;
  town?: string;
  village?: string;
  county?: string;
  state?: string;
  region?: string;
  country?: string;
  country_code?: string;
  lat: number;
  lon: number;
}

const normalizeGeoapify = (props: GeoapifyProps): NormalizedLocation => ({
  id: props.place_id ?? `${props.lat},${props.lon}`,
  formattedAddress: props.formatted ?? "",
  name: props.name || props.address_line1 || "",
  city: props.city || props.town || props.village || props.county || "",
  state: props.state || props.region || "",
  country: props.country || "",
  countryCode: props.country_code ? props.country_code.toUpperCase() : "",
  lat: props.lat,
  lon: props.lon,
});

router.get("/locations/search", async (req: Request, res: Response): Promise<void> => {
  const raw = req.query.q;
  const query = typeof raw === "string" ? raw.trim() : "";

  if (query.length < 2) {
    res.status(400).json({ error: "Please enter at least 2 characters." });
    return;
  }
  if (query.length > 200) {
    res.status(400).json({ error: "Search text is too long." });
    return;
  }

  const cacheKey = query.toLowerCase();
  let localResults: NormalizedLocation[] = [];
  try {
    const rx = new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    const destinations = await Destination.find({
      status: "active",
      $or: [
        { name: rx },
        { country: rx },
        { region: rx },
        { division: rx },
        { district: rx },
        { address: rx },
      ],
    })
      .limit(8)
      .lean();

    localResults = destinations
      .filter((d) => Array.isArray(d.location?.coordinates) && d.location.coordinates.length === 2)
      .map((d) => {
        const [lon, lat] = d.location!.coordinates as [number, number];
        const region = d.region || d.division || d.district || "";
        return {
          id: String(d._id),
          destinationId: String(d._id),
          formattedAddress: [d.name, region, d.country].filter(Boolean).join(", "),
          name: d.name,
          city: region,
          state: region,
          country: d.country,
          countryCode: "",
          lat,
          lon,
        };
      });

    const cached = locationCache.get(cacheKey);
    if (cached && cached.expiresAt > Date.now()) {
      const merged = mergeResults(localResults, cached.results);
      res.json({ source: "cache", results: merged });
      return;
    }

    let remoteResults: NormalizedLocation[] = [];

    if (env.GEOAPIFY_API_KEY && env.GEOAPIFY_API_KEY !== "your_api_key_here") {
      const url = new URL("https://api.geoapify.com/v1/geocode/autocomplete");
      url.searchParams.set("text", query);
      url.searchParams.set("apiKey", env.GEOAPIFY_API_KEY);
      url.searchParams.set("limit", "8");
      url.searchParams.set("lang", "en");

      const response = await fetch(url.toString(), { signal: AbortSignal.timeout(8000) });
      if (!response.ok) throw new Error(`Geoapify error ${response.status}`);
      const data = (await response.json()) as { features?: { properties: GeoapifyProps }[] };
      remoteResults = (data.features ?? []).map((f) => normalizeGeoapify(f.properties));
    } else {
      // Fallback: OpenStreetMap Photon API (free, no key).
      const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(query)}&limit=8&lang=en`;
      const response = await fetch(url, { signal: AbortSignal.timeout(6000) }).catch(() => null);

      if (response?.ok) {
        const data = (await response.json()) as {
          features?: {
            geometry: { coordinates: [number, number] };
            properties: {
              osm_id?: number;
              name?: string;
              city?: string;
              state?: string;
              country?: string;
              countrycode?: string;
            };
          }[];
        };

        remoteResults = (data.features ?? []).map((f, idx) => {
          const [lon, lat] = f.geometry.coordinates;
          const p = f.properties;
          const parts = [p.name, p.city, p.state, p.country].filter(Boolean);
          return {
            id: String(p.osm_id ?? `${lat},${lon}-${idx}`),
            formattedAddress: Array.from(new Set(parts)).join(", "),
            name: p.name || "",
            city: p.city || "",
            state: p.state || "",
            country: p.country || "",
            countryCode: (p.countrycode || "").toUpperCase(),
            lat,
            lon,
          };
        });
      }

    }

    locationCache.set(cacheKey, { expiresAt: Date.now() + CACHE_TTL_MS, results: remoteResults });
    res.json({ source: "api", results: mergeResults(localResults, remoteResults) });
  } catch (err) {
    if (localResults.length > 0) {
      res.json({ source: "database", results: localResults });
      return;
    }
    res.status(502).json({ error: "Failed to fetch location data." });
  }
});

function mergeResults(local: NormalizedLocation[], remote: NormalizedLocation[]) {
  const seen = new Set<string>();
  return [...local, ...remote]
    .filter((result) => {
      const key = result.formattedAddress.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, 8);
}

export default router;
