import type { RiskZone } from '@/types/wildfire';

const SR = { wkid: 4326 };

export const riskZones: RiskZone[] = [
  {
    id: 'rz-001',
    name: 'Angeles National Forest',
    riskLevel: 'high',
    area: 173000,
    geometry: {
      rings: [[
        [-118.1, 34.3], [-118.0, 34.3], [-117.9, 34.25], [-117.85, 34.15],
        [-117.9, 34.05], [-118.0, 34.0], [-118.1, 34.05], [-118.15, 34.15],
        [-118.1, 34.3]
      ]],
      spatialReference: SR,
    },
  },
  {
    id: 'rz-002',
    name: 'Ventura County Hills',
    riskLevel: 'high',
    area: 95000,
    geometry: {
      rings: [[
        [-119.2, 34.5], [-119.0, 34.5], [-118.8, 34.4], [-118.7, 34.3],
        [-118.8, 34.2], [-119.0, 34.15], [-119.2, 34.2], [-119.3, 34.3],
        [-119.2, 34.5]
      ]],
      spatialReference: SR,
    },
  },
  {
    id: 'rz-003',
    name: 'San Bernardino Mountains',
    riskLevel: 'high',
    area: 210000,
    geometry: {
      rings: [[
        [-117.2, 34.3], [-117.0, 34.3], [-116.8, 34.2], [-116.7, 34.0],
        [-116.8, 33.8], [-117.0, 33.7], [-117.2, 33.8], [-117.3, 34.0],
        [-117.2, 34.3]
      ]],
      spatialReference: SR,
    },
  },
  {
    id: 'rz-004',
    name: 'Riverside County Foothills',
    riskLevel: 'moderate',
    area: 145000,
    geometry: {
      rings: [[
        [-117.5, 33.9], [-117.3, 33.9], [-117.1, 33.8], [-117.0, 33.6],
        [-117.1, 33.4], [-117.3, 33.3], [-117.5, 33.4], [-117.6, 33.6],
        [-117.5, 33.9]
      ]],
      spatialReference: SR,
    },
  },
  {
    id: 'rz-005',
    name: 'Orange County Mountains',
    riskLevel: 'moderate',
    area: 62000,
    geometry: {
      rings: [[
        [-117.8, 33.8], [-117.6, 33.8], [-117.5, 33.7], [-117.45, 33.6],
        [-117.5, 33.5], [-117.6, 33.45], [-117.8, 33.5], [-117.85, 33.6],
        [-117.8, 33.8]
      ]],
      spatialReference: SR,
    },
  },
  {
    id: 'rz-006',
    name: 'Santa Monica Mountains',
    riskLevel: 'moderate',
    area: 48000,
    geometry: {
      rings: [[
        [-118.9, 34.1], [-118.7, 34.1], [-118.6, 34.0], [-118.55, 33.9],
        [-118.6, 33.8], [-118.7, 33.75], [-118.9, 33.8], [-118.95, 33.9],
        [-118.9, 34.1]
      ]],
      spatialReference: SR,
    },
  },
  {
    id: 'rz-007',
    name: 'Laguna Mountains',
    riskLevel: 'low',
    area: 28000,
    geometry: {
      rings: [[
        [-116.6, 32.9], [-116.4, 32.9], [-116.3, 32.8], [-116.25, 32.7],
        [-116.3, 32.6], [-116.4, 32.55], [-116.6, 32.6], [-116.65, 32.7],
        [-116.6, 32.9]
      ]],
      spatialReference: SR,
    },
  },
  {
    id: 'rz-008',
    name: 'Simi Hills',
    riskLevel: 'moderate',
    area: 35000,
    geometry: {
      rings: [[
        [-118.8, 34.3], [-118.6, 34.3], [-118.5, 34.2], [-118.45, 34.1],
        [-118.5, 34.0], [-118.6, 33.95], [-118.8, 34.0], [-118.85, 34.1],
        [-118.8, 34.3]
      ]],
      spatialReference: SR,
    },
  },
  {
    id: 'rz-009',
    name: 'Palos Verdes Hills',
    riskLevel: 'low',
    area: 18000,
    geometry: {
      rings: [[
        [-118.4, 33.85], [-118.2, 33.85], [-118.1, 33.8], [-118.05, 33.7],
        [-118.1, 33.6], [-118.2, 33.55], [-118.4, 33.6], [-118.45, 33.7],
        [-118.4, 33.85]
      ]],
      spatialReference: SR,
    },
  },
  {
    id: 'rz-010',
    name: 'Conejo Valley',
    riskLevel: 'low',
    area: 22000,
    geometry: {
      rings: [[
        [-119.1, 34.25], [-118.9, 34.25], [-118.8, 34.15], [-118.75, 34.05],
        [-118.8, 33.95], [-118.9, 33.9], [-119.1, 33.95], [-119.15, 34.05],
        [-119.1, 34.25]
      ]],
      spatialReference: SR,
    },
  },
];
