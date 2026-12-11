import { useState, useCallback } from 'react';
import type { MapView } from '@arcgis/core/views';
import { MapContainer } from '@/components/MapContainer';
import { LayerPanel } from '@/components/LayerPanel';
import { SearchBar } from '@/components/SearchBar';
import { Legend } from '@/components/Legend';
import { useLayerManager } from '@/hooks/useLayerManager';
import { useSearch } from '@/hooks/useSearch';
import { riskZones } from '@/data/riskZones';
import { fireIncidents } from '@/data/fireIncidents';
import { evacuationRoutes } from '@/data/evacuationRoutes';
import { weatherDataPoints } from '@/data/weatherData';

function App() {
  const [view, setView] = useState<MapView | null>(null);
  const [layerPanelOpen, setLayerPanelOpen] = useState(true);

  const handleMapViewReady = useCallback((v: MapView) => {
    setView(v);
  }, []);

  const { layerState, toggleLayer } = useLayerManager(
    { current: view } as any,
    riskZones,
    fireIncidents,
    evacuationRoutes,
    weatherDataPoints,
  );

  const { query, setQuery, isLoading, error, search } = useSearch(
    { current: view } as any,
  );

  return (
    <div className="app">
      <header className="app-header">
        <h1>🔥 Wildfire Risk Dashboard</h1>
        <SearchBar
          query={query}
          onQueryChange={setQuery}
          onSearch={search}
          isLoading={isLoading}
          error={error}
        />
      </header>
      <main className="app-main">
        <LayerPanel
          layerState={layerState}
          onToggle={toggleLayer}
          isOpen={layerPanelOpen}
          onToggleOpen={() => setLayerPanelOpen((p) => !p)}
        />
        <div className="map-area">
          <MapContainer onMapViewReady={handleMapViewReady} />
          <Legend />
        </div>
      </main>
    </div>
  );
}

export default App;
