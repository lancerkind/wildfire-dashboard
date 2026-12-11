declare module '@arcgis/core/views' {
  export interface MapView {
    map: any;
    container: HTMLElement;
    graphics: any;
    popup: any;
    goTo(target: any): Promise<void>;
    on(event: string, handler: (...args: any[]) => void): void;
    off(event: string, handler: (...args: any[]) => void): void;
    hitTest(event: MouseEvent): Promise<any>;
    destroy(): void;
  }
  export interface Map {
    basemap: any;
  }
}

declare module '@arcgis/core/views/MapView' {
  export { MapView } from '../views';
}

declare module '@arcgis/core/views/Map' {
  export { Map } from '../views';
}

declare module '@arcgis/core/entities' {
  export interface Graphic {
    geometry: any;
    symbol: any;
    attributes: Record<string, any>;
  }
}

declare module '@arcgis/core/loader' {
  export function loadModules<T extends string[]>(modules: T): Promise<{ [K in keyof T]: any }>;
}

declare module '@arcgis/core/Map' {
  export default class Map {
    constructor(options: { basemap: string });
  }
}

declare module '@arcgis/core/views/MapView' {
  export default class MapView {
    constructor(options: { map: any; container: string | HTMLElement; center: [number, number]; zoom: number });
    map: any;
    container: HTMLElement;
    graphics: any;
    popup: any;
    goTo(target: any): Promise<void>;
    on(event: string, handler: (...args: any[]) => void): void;
    off(event: string, handler: (...args: any[]) => void): void;
    hitTest(event: MouseEvent): Promise<any>;
    destroy(): void;
  }
}

declare module '@arcgis/core/symbols/SimpleFillSymbol' {
  export default class SimpleFillSymbol {
    constructor(options: { color: [number, number, number, number]; outline: any });
  }
}

declare module '@arcgis/core/symbols/SimpleMarkerSymbol' {
  export default class SimpleMarkerSymbol {
    constructor(options: { size: number; color: [number, number, number, number]; outline: { color: [number, number, number, number]; width: number } });
  }
}

declare module '@arcgis/core/symbols/SimpleLineSymbol' {
  export default class SimpleLineSymbol {
    constructor(options: { color: [number, number, number, number]; width: number; style: string });
  }
}

declare module '@arcgis/core/symbols/TextSymbol' {
  export default class TextSymbol {
    constructor(options: { text: string; color: string; size: number; haloColor: string; haloSize: number; yoffset: number });
  }
}

declare module '@arcgis/core/Graphic' {
  export default class Graphic {
    constructor(options: { geometry: any; symbol: any; attributes: Record<string, any> });
  }
}

declare module '@arcgis/core/tasks/Geocoder' {
  export default class Geocoder {
    constructor(options: { geocodingLayers: any[] });
    addressToLocations(query: string, options: any): Promise<any[]>;
  }
}

declare module '@arcgis/core/layers/GeocodingLayer' {
  export default class GeocodingLayer {
    constructor();
  }
}
