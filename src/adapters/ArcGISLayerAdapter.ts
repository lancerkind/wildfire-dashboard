import { loadModules } from 'esri-loader';
import type { RiskZone, FireIncident, EvacuationRoute } from '@/types/wildfire';

const RISK_COLORS: Record<string, [number, number, number, number]> = {
  high: [220, 38, 38, 0.5],
  moderate: [245, 158, 11, 0.5],
  low: [34, 197, 94, 0.5],
};

const RISK_OUTLINE: Record<string, [number, number, number, number]> = {
  high: [153, 27, 27],
  moderate: [146, 64, 14],
  low: [22, 101, 52],
};

export class ArcGISLayerAdapter {
  private graphicsLayers: Map<string, any[]> = new Map();

  async addRiskZones(view: any, zones: RiskZone[]): Promise<void> {
    const [SimpleFillSymbol, SimpleLineSymbol, Graphic] = await loadModules([
      'esri/symbols/SimpleFillSymbol',
      'esri/symbols/SimpleLineSymbol',
      'esri/Graphic',
    ]);

    const graphics: any[] = zones.map((zone) => {
      const fillSymbol = new SimpleFillSymbol({
        color: RISK_COLORS[zone.riskLevel],
        outline: new SimpleLineSymbol({
          color: RISK_OUTLINE[zone.riskLevel],
          width: 2,
        }),
      });
      return new Graphic({
        geometry: zone.geometry,
        symbol: fillSymbol,
        attributes: {
          id: zone.id,
          name: zone.name,
          riskLevel: zone.riskLevel,
          area: zone.area,
        },
      });
    });

    view.graphics.addMany(graphics);
    this.graphicsLayers.set('riskZones', graphics);
  }

  async addFireIncidents(view: any, incidents: FireIncident[]): Promise<void> {
    const [SimpleMarkerSymbol, Graphic] = await loadModules([
      'esri/symbols/SimpleMarkerSymbol',
      'esri/Graphic',
    ]);

    const graphics: any[] = incidents.map((incident) => {
      const radius = Math.max(4, Math.min(16, Math.sqrt(incident.sizeAcres) / 15));
      const markerSymbol = new SimpleMarkerSymbol({
        size: radius,
        color: incident.status === 'active'
          ? [220, 38, 38, 0.9]
          : [245, 158, 11, 0.7],
        outline: {
          color: [255, 255, 255, 0.8],
          width: 2,
        },
      });

      return new Graphic({
        geometry: incident.location,
        symbol: markerSymbol,
        attributes: {
          id: incident.id,
          name: incident.name,
          date: incident.date,
          sizeAcres: incident.sizeAcres,
          containmentPercent: incident.containmentPercent,
          status: incident.status,
        },
      });
    });

    view.graphics.addMany(graphics);
    this.graphicsLayers.set('fireIncidents', graphics);
  }

  async addEvacuationRoutes(view: any, routes: EvacuationRoute[]): Promise<void> {
    const [SimpleLineSymbol, Graphic] = await loadModules([
      'esri/symbols/SimpleLineSymbol',
      'esri/Graphic',
    ]);

    const graphics: any[] = routes.map((route) => {
      const lineSymbol = new SimpleLineSymbol({
        color: route.status === 'open'
          ? [34, 197, 94, 0.9]
          : [220, 38, 38, 0.9],
        width: route.status === 'open' ? 4 : 3,
        style: route.status === 'open' ? 'solid' : 'dash',
      });
      return new Graphic({
        geometry: route.geometry,
        symbol: lineSymbol,
        attributes: {
          id: route.id,
          name: route.name,
          status: route.status,
        },
      });
    });

    view.graphics.addMany(graphics);
    this.graphicsLayers.set('evacuationRoutes', graphics);
  }

  async addWeatherOverlay(view: any, dataPoints: { x: number; y: number; temperature: number }[]): Promise<void> {
    const [SimpleMarkerSymbol, Graphic] = await loadModules([
      'esri/symbols/SimpleMarkerSymbol',
      'esri/Graphic',
    ]);

    const graphics: any[] = dataPoints.map((point) => {
      const temp = point.temperature;
      let color: [number, number, number, number];
      if (temp >= 90) color = [220, 38, 38, 0.8];
      else if (temp >= 80) color = [249, 115, 22, 0.8];
      else if (temp >= 70) color = [234, 179, 8, 0.8];
      else color = [34, 197, 94, 0.8];

      return new Graphic({
        geometry: { x: point.x, y: point.y, spatialReference: { wkid: 4326 } },
        symbol: new SimpleMarkerSymbol({
          size: 12,
          color,
          outline: { color: 'white', width: 2 },
        }),
        attributes: {
          temperature: temp,
        },
      });
    });

    view.graphics.addMany(graphics);
    this.graphicsLayers.set('weatherOverlay', graphics);
  }

  removeLayer(view: any, layerName: string): void {
    const graphics = this.graphicsLayers.get(layerName);
    if (graphics) {
      view.graphics.removeMany(graphics);
      this.graphicsLayers.delete(layerName);
    }
  }

  clearAllLayers(view: any): void {
    for (const [, graphics] of this.graphicsLayers) {
      view.graphics.removeMany(graphics);
    }
    this.graphicsLayers.clear();
  }

  getLayerNames(): string[] {
    return Array.from(this.graphicsLayers.keys());
  }
}