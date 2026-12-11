import { useRef, useEffect, useCallback } from 'react';
import type { MapView } from '@arcgis/core/views';
import { useArcGISMap } from '@/hooks/useArcGISMap';
import { useLayerManager } from '@/hooks/useLayerManager';
import { riskZones } from '@/data/riskZones';
import { fireIncidents } from '@/data/fireIncidents';
import { evacuationRoutes } from '@/data/evacuationRoutes';
import { weatherDataPoints } from '@/data/weatherData';

interface Props {
  onMapViewReady: (view: MapView) => void;
}

export function MapContainer({ onMapViewReady }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<MapView | null>(null);
  const initializedRef = useRef(false);
  const { adapter, isInitialized, isError, errorMessage, initialize } = useArcGISMap(
    containerRef,
    { center: [-118.25, 34.05], zoom: 8 },
  );

  const { layerState, toggleLayer, addLayer } = useLayerManager(
    viewRef,
    riskZones,
    fireIncidents,
    evacuationRoutes,
    weatherDataPoints,
  );

  // When adapter initializes, grab the view and set up layers
  useEffect(() => {
    if (!adapter || initializedRef.current) return;
    initializedRef.current = true;

    const view = adapter.getView();
    if (!view) return;

    viewRef.current = view;
    onMapViewReady(view);

    // Auto-add default-on layers
    const defaultOnLayers: (keyof typeof layerState)[] = ['riskZones'];
    defaultOnLayers.forEach((layer) => addLayer(layer));
  }, [adapter, onMapViewReady, addLayer, layerState]);

  const handleMapClick = useCallback(
    (event: MouseEvent) => {
      const view = viewRef.current;
      if (!view) return;

      view.hitTest(event).then((response) => {
        const graphic = response?.results.find((r) => r.graphic)?.graphic;
        if (graphic && graphic.attributes) {
          const attrs = graphic.attributes as Record<string, string | number>;
          const popupContent = document.createElement('div');
          popupContent.className = 'arcgis-popup-content';
          popupContent.innerHTML = `
            <h3 style="margin:0 0 8px 0;font-size:14px;">${attrs.name}</h3>
            ${attrs.riskLevel ? `<p style="margin:4px 0;"><strong>Risk Level:</strong> <span style="color:${
              attrs.riskLevel === 'high' ? '#dc2626' : attrs.riskLevel === 'moderate' ? '#f59e0b' : '#22c55e'
            }">${attrs.riskLevel}</span></p>` : ''}
            ${attrs.area ? `<p style="margin:4px 0;"><strong>Area:</strong> ${Number(attrs.area).toLocaleString()} acres</p>` : ''}
            ${attrs.date ? `<p style="margin:4px 0;"><strong>Date:</strong> ${attrs.date}</p>` : ''}
            ${attrs.sizeAcres ? `<p style="margin:4px 0;"><strong>Size:</strong> ${Number(attrs.sizeAcres).toLocaleString()} acres</p>` : ''}
            ${attrs.containmentPercent !== undefined ? `<p style="margin:4px 0;"><strong>Containment:</strong> ${attrs.containmentPercent}%</p>` : ''}
            ${attrs.status ? `<p style="margin:4px 0;"><strong>Status:</strong> ${attrs.status}</p>` : ''}
          `;
          view.popup.open({
            title: 'Details',
            content: popupContent,
            location: event as unknown as { x: number, y: number },
          });
        } else {
          view.popup.close();
        }
      });
    },
    [],
  );

  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;

    view.on('click', handleMapClick as any);
    return () => {
      view.off('click', handleMapClick as any);
    };
  }, [handleMapClick]);

  if (isError) {
    return (
      <div className="map-container map-error">
        <p>{errorMessage}</p>
        <button onClick={initialize}>Retry</button>
      </div>
    );
  }

  return (
    <div className="map-container">
      {!isInitialized && <div className="map-loading">Loading map...</div>}
      <div ref={containerRef} className="map-view" />
    </div>
  );
}