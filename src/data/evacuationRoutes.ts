import type { EvacuationRoute } from '@/types/wildfire';

const SR = { wkid: 4326 };

export const evacuationRoutes: EvacuationRoute[] = [
  {
    id: 'er-001',
    name: 'SR-14 North',
    status: 'open',
    geometry: {
      paths: [[
        [-118.2, 34.4], [-118.2, 34.5], [-118.2, 34.6], [-118.2, 34.7],
        [-118.2, 34.8], [-118.2, 34.9]
      ]],
      spatialReference: SR,
    },
  },
  {
    id: 'er-002',
    name: 'CA-2 East',
    status: 'open',
    geometry: {
      paths: [[
        [-118.5, 34.2], [-118.3, 34.2], [-118.1, 34.2], [-117.9, 34.2],
        [-117.7, 34.2], [-117.5, 34.2]
      ]],
      spatialReference: SR,
    },
  },
  {
    id: 'er-003',
    name: 'I-5 North',
    status: 'open',
    geometry: {
      paths: [[
        [-118.4, 33.8], [-118.4, 34.0], [-118.4, 34.2], [-118.4, 34.4],
        [-118.4, 34.6], [-118.4, 34.8]
      ]],
      spatialReference: SR,
    },
  },
  {
    id: 'er-004',
    name: 'SR-90 West',
    status: 'closed',
    geometry: {
      paths: [[
        [-117.8, 33.7], [-118.0, 33.7], [-118.2, 33.7], [-118.4, 33.7],
        [-118.6, 33.7]
      ]],
      spatialReference: SR,
    },
  },
  {
    id: 'er-005',
    name: 'I-10 East',
    status: 'open',
    geometry: {
      paths: [[
        [-118.5, 34.0], [-118.3, 34.0], [-118.1, 34.0], [-117.9, 34.0],
        [-117.7, 34.0], [-117.5, 34.0]
      ]],
      spatialReference: SR,
    },
  },
];
