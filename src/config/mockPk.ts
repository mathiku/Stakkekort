export const MOCK_PK = 'mock';

export const isMockPk = (pk?: string): boolean =>
  import.meta.env.DEV && pk === MOCK_PK;

/** WGS84 bounds around a Danish forest area: [[south, west], [north, east]] */
export const MOCK_BOUNDS: [[number, number], [number, number]] = [
  [56.145, 9.52],
  [56.185, 9.58],
];

export const MOCK_SITE_INFO = {
  workingsitename: 'Mock testkort',
  workingsiteid: 'MOCK-001',
  timestamp: '2026-12-18T08:00:00.000Z',
  roadblock: 'Testdata til baggrundskort og signaturforklaring',
};

export const MOCK_MAP_POINTS = [
  {
    coordinates: [9.55, 56.165] as [number, number],
    properties: { pk: MOCK_PK },
  },
  {
    coordinates: [9.545, 56.158] as [number, number],
    properties: { pk: MOCK_PK },
  },
];
