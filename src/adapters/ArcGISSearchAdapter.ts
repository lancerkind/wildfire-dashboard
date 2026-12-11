import { loadModules } from 'esri-loader';
import type { SearchResult } from '@/types/wildfire';

export class ArcGISSearchAdapter {
  private geocoder: any = null;

  async initialize(): Promise<void> {
    const [GeocodingLayer] = await loadModules([
      'esri/layers/GeocodingLayer',
    ]);
    this.geocoder = new GeocodingLayer();
  }

  async search(query: string): Promise<SearchResult[]> {
    if (!this.geocoder) {
      await this.initialize();
    }

    const [Geocoder] = await loadModules([
      'esri/tasks/Geocoder',
    ]);

    const geocoder = new Geocoder({
      geocodingLayers: [this.geocoder],
    });

    const results = await geocoder.addressToLocations(query, {
      maxResults: 5,
      outSpatialReference: { wkid: 4326 },
    });

    return results.map((r: any) => ({
      name: r.address || query,
      x: r.location.x,
      y: r.location.y,
      zoom: 12,
    }));
  }

  async navigateTo(view: any, result: SearchResult): Promise<void> {
    await view.goTo({
      target: { x: result.x, y: result.y, spatialReference: { wkid: 4326 } },
      zoom: result.zoom,
    });
  }
}