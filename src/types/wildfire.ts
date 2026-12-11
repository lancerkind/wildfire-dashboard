export type RiskLevel = 'high' | 'moderate' | 'low';

export interface RiskZone {
  id: string;
  name: string;
  riskLevel: RiskLevel;
  area: number;
  geometry: {
    rings: number[][][];
    spatialReference: { wkid: number };
  };
}

export interface FireIncident {
  id: string;
  name: string;
  location: {
    x: number;
    y: number;
    spatialReference: { wkid: number };
  };
  date: string;
  sizeAcres: number;
  containmentPercent: number;
  status: 'active' | 'contained' | 'extinguished';
}

export interface EvacuationRoute {
  id: string;
  name: string;
  status: 'open' | 'closed';
  geometry: {
    paths: number[][][];
    spatialReference: { wkid: number };
  };
}

export interface WeatherDataPoint {
  x: number;
  y: number;
  temperature: number;
  windSpeed: number;
  windDirection: number;
  timestamp: string;
}

export type LayerType = 'riskZones' | 'fireIncidents' | 'evacuationRoutes' | 'weatherOverlay';

export interface LayerState {
  riskZones: boolean;
  fireIncidents: boolean;
  evacuationRoutes: boolean;
  weatherOverlay: boolean;
}

export interface ArcGISViewProperties {
  center: [number, number];
  zoom: number;
}
