import type { LayerState, LayerType } from '@/types/wildfire';

interface Props {
  layerState: LayerState;
  onToggle: (layer: LayerType) => void;
  isOpen: boolean;
  onToggleOpen: () => void;
}

const LAYER_CONFIG: Record<LayerType, { label: string; icon: string }> = {
  riskZones: { label: 'Risk Zones', icon: '🔥' },
  fireIncidents: { label: 'Fire Incidents', icon: '📍' },
  evacuationRoutes: { label: 'Evacuation Routes', icon: '🛣️' },
  weatherOverlay: { label: 'Weather Overlay', icon: '🌡️' },
};

export function LayerPanel({ layerState, onToggle, isOpen, onToggleOpen }: Props) {
  return (
    <>
      <button className="layer-toggle-btn" onClick={onToggleOpen} aria-label="Toggle layer panel">
        {isOpen ? '✕' : '☰ Layers'}
      </button>
      <div className={`layer-panel ${isOpen ? 'open' : ''}`}>
        <h3>Layers</h3>
        <ul className="layer-list">
          {(Object.keys(LAYER_CONFIG) as LayerType[]).map((layer) => {
            const config = LAYER_CONFIG[layer];
            return (
              <li key={layer} className="layer-item">
                <label className="layer-toggle">
                  <input
                    type="checkbox"
                    checked={layerState[layer]}
                    onChange={() => onToggle(layer)}
                  />
                  <span className="layer-icon">{config.icon}</span>
                  <span className="layer-label">{config.label}</span>
                </label>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
