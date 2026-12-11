import { useState, useCallback, useRef } from 'react';
import type { MapView } from '@arcgis/core/views';
import type { LayerState, LayerType } from '@/types/wildfire';
import type { RiskZone } from '@/types/wildfire';
import type { FireIncident } from '@/types/wildfire';
import type { EvacuationRoute } from '@/types/wildfire';
import type { WeatherDataPoint } from '@/types/wildfire';
import { ArcGISLayerAdapter } from '@/adapters/ArcGISLayerAdapter';

const DEFAULT_LAYER_STATE: LayerState = {
  riskZones: true,
  fireIncidents: false,
  evacuationRoutes: false,
  weatherOverlay: false,
};

export function useLayerManager(
  viewRef: React.MutableRefObject<MapView | null>,
  riskZones: RiskZone[],
  fireIncidents: FireIncident[],
  evacuationRoutes: EvacuationRoute[],
  weatherDataPoints: WeatherDataPoint[],
) {
  const [layerState, setLayerState] = useState<LayerState>(DEFAULT_LAYER_STATE);
  const layerAdapterRef = useRef<ArcGISLayerAdapter | null>(null);

  const addLayer = useCallback(async (layer: LayerType) => {
    const view = viewRef.current;
    if (!view) return;

    if (!layerAdapterRef.current) {
      layerAdapterRef.current = new ArcGISLayerAdapter();
    }

    const adapter = layerAdapterRef.current;
    switch (layer) {
      case 'riskZones':
        await adapter.addRiskZones(view, riskZones);
        break;
      case 'fireIncidents':
        await adapter.addFireIncidents(view, fireIncidents);
        break;
      case 'evacuationRoutes':
        await adapter.addEvacuationRoutes(view, evacuationRoutes);
        break;
      case 'weatherOverlay':
        await adapter.addWeatherOverlay(view, weatherDataPoints);
        break;
    }
  }, [viewRef, riskZones, fireIncidents, evacuationRoutes, weatherDataPoints]);

  const removeLayer = useCallback((layer: LayerType) => {
    const view = viewRef.current;
    if (!view || !layerAdapterRef.current) return;
    layerAdapterRef.current.removeLayer(view, layer);
  }, [viewRef]);

  const toggleLayer = useCallback(async (layer: LayerType) => {
    const newState = !layerState[layer];
    setLayerState((prev) => ({ ...prev, [layer]: newState }));

    if (newState) {
      await addLayer(layer);
    } else {
      removeLayer(layer);
    }
  }, [layerState, addLayer, removeLayer]);

  return { layerState, toggleLayer, addLayer, removeLayer };
}