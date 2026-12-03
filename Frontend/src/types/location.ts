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
