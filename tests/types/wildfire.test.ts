import { describe, it, expect } from 'vitest';
import type { RiskZone, FireIncident, EvacuationRoute } from '@/types/wildfire';
import { riskZones } from '@/data/riskZones';
import { fireIncidents } from '@/data/fireIncidents';
import { evacuationRoutes } from '@/data/evacuationRoutes';

describe('RiskZone types', () => {
  it('should have valid risk zones', () => {
    expect(riskZones.length).toBeGreaterThan(0);
    riskZones.forEach((zone) => {
      expect(zone.id).toBeDefined();
      expect(zone.name).toBeDefined();
      expect(['high', 'moderate', 'low']).toContain(zone.riskLevel);
      expect(zone.area).toBeGreaterThan(0);
      expect(zone.geometry.rings).toBeDefined();
      expect(zone.geometry.spatialReference.wkid).toBe(4326);
    });
  });
});

describe('FireIncident types', () => {
  it('should have valid fire incidents', () => {
    expect(fireIncidents.length).toBeGreaterThan(0);
    fireIncidents.forEach((incident) => {
      expect(incident.id).toBeDefined();
      expect(incident.name).toBeDefined();
      expect(incident.location.x).toBeDefined();
      expect(incident.location.y).toBeDefined();
      expect(incident.sizeAcres).toBeGreaterThan(0);
      expect(incident.containmentPercent).toBeGreaterThanOrEqual(0);
      expect(incident.containmentPercent).toBeLessThanOrEqual(100);
      expect(['active', 'contained', 'extinguished']).toContain(incident.status);
    });
  });
});

describe('EvacuationRoute types', () => {
  it('should have valid evacuation routes', () => {
    expect(evacuationRoutes.length).toBeGreaterThan(0);
    evacuationRoutes.forEach((route) => {
      expect(route.id).toBeDefined();
      expect(route.name).toBeDefined();
      expect(['open', 'closed']).toContain(route.status);
      expect(route.geometry.paths).toBeDefined();
    });
  });
});
