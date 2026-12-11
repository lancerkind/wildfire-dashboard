import { loadModules } from 'esri-loader';
import type { ArcGISViewProperties } from '@/types/wildfire';

export interface ArcGISMapAdapterOptions {
  apiKey?: string;
  basemap: string;
  viewProperties: ArcGISViewProperties;
}

export class ArcGISMapAdapter {
  private map: any = null;
  private view: any = null;
  private options: ArcGISMapAdapterOptions;

  constructor(options: ArcGISMapAdapterOptions) {
    this.options = options;
  }

  async initialize(container: HTMLDivElement): Promise<void> {
    const [Map, MapView] = await loadModules([
      'esri/Map',
      'esri/views/MapView',
    ]);

    this.map = new Map({ basemap: this.options.basemap });

    this.view = new MapView({
      map: this.map,
      container,
      center: this.options.viewProperties.center,
      zoom: this.options.viewProperties.zoom,
    });
  }

  getMap(): any {
    return this.map;
  }

  getView(): any {
    return this.view;
  }

  async setView(center: [number, number], zoom: number): Promise<void> {
    if (!this.view) {
      throw new Error('MapView not initialized');
    }
    await this.view.goTo({ center, zoom });
  }

  async destroy(): Promise<void> {
    if (this.view) {
      this.view.destroy();
      this.view = null;
    }
    this.map = null;
  }
}