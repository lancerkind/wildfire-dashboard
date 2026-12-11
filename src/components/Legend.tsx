export function Legend() {
  return (
    <div className="legend">
      <h4>Risk Levels</h4>
      <div className="legend-item">
        <span className="legend-color" style={{ backgroundColor: '#dc2626' }} />
        <span>High Risk</span>
      </div>
      <div className="legend-item">
        <span className="legend-color" style={{ backgroundColor: '#f59e0b' }} />
        <span>Moderate Risk</span>
      </div>
      <div className="legend-item">
        <span className="legend-color" style={{ backgroundColor: '#22c55e' }} />
        <span>Low Risk</span>
      </div>
      <h4 style={{ marginTop: '12px' }}>Fire Incidents</h4>
      <div className="legend-item">
        <span className="legend-color" style={{ backgroundColor: '#dc2626', borderRadius: '50%' }} />
        <span>Active</span>
      </div>
      <div className="legend-item">
        <span className="legend-color" style={{ backgroundColor: '#f59e0b', borderRadius: '50%' }} />
        <span>Contained/Extinguished</span>
      </div>
      <h4 style={{ marginTop: '12px' }}>Evacuation Routes</h4>
      <div className="legend-item">
        <span className="legend-line" style={{ borderColor: '#22c55e' }} />
        <span>Open</span>
      </div>
      <div className="legend-item">
        <span className="legend-line" style={{ borderColor: '#dc2626', borderStyle: 'dashed' }} />
        <span>Closed</span>
      </div>
    </div>
  );
}
