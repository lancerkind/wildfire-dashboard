const http = require('http');

const urls = [
  'http://localhost:5176/',
  'http://localhost:5176/src/main.tsx',
  'http://localhost:5176/src/App.tsx',
  'http://localhost:5176/src/components/MapContainer.tsx',
  'http://localhost:5176/src/hooks/useArcGISMap.ts',
  'http://localhost:5176/src/hooks/useLayerManager.ts',
  'http://localhost:5176/src/adapters/ArcGISMapAdapter.ts',
  'http://localhost:5176/src/adapters/ArcGISLayerAdapter.ts',
  'http://localhost:5176/src/adapters/ArcGISSearchAdapter.ts',
];

async function testUrl(url) {
  return new Promise((resolve) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        resolve({ url, status: res.statusCode, size: data.length, hasError: data.includes('Error') || data.includes('error') || data.includes('undefined') });
      });
    }).on('error', (err) => {
      resolve({ url, status: 'error', size: 0, error: err.message });
    });
  });
}

async function main() {
  console.log('=== Dashboard Test ===\n');
  for (const url of urls) {
    const result = await testUrl(url);
    if (result.error) {
      console.log(`❌ ${url}: ${result.error}`);
    } else {
      const status = result.status === 200 ? '✅' : '⚠️';
      console.log(`${status} ${url}: ${result.status} (${result.size} bytes)`);
      if (result.hasError) {
        console.log('   ⚠️ Contains error indicators');
      }
    }
  }
}

main();