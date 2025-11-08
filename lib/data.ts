export interface Exchange {
  id: string;
  name: string;
  lat: number;
  lon: number;
  provider: "AWS" | "GCP" | "Azure";
  region: string;
}

export const exchanges: Exchange[] = [
  // Binance
  {
    id: "binance-tokyo",
    name: "Binance Tokyo",
    lat: 35.6762,
    lon: 139.6503,
    provider: "AWS",
    region: "ap-northeast-1",
  },
  {
    id: "binance-singapore",
    name: "Binance Singapore",
    lat: 1.3521,
    lon: 103.8198,
    provider: "AWS",
    region: "ap-southeast-1",
  },
  {
    id: "binance-frankfurt",
    name: "Binance Frankfurt",
    lat: 50.1109,
    lon: 8.6821,
    provider: "AWS",
    region: "eu-central-1",
  },

  // OKX
  {
    id: "okx-hongkong",
    name: "OKX Hong Kong",
    lat: 22.3193,
    lon: 114.1694,
    provider: "GCP",
    region: "asia-east2",
  },
  {
    id: "okx-london",
    name: "OKX London",
    lat: 51.5074,
    lon: -0.1278,
    provider: "GCP",
    region: "europe-west2",
  },
  {
    id: "okx-mumbai",
    name: "OKX Mumbai",
    lat: 19.076,
    lon: 72.8777,
    provider: "GCP",
    region: "asia-south1",
  },

  // Deribit
  {
    id: "deribit-amsterdam",
    name: "Deribit Amsterdam",
    lat: 52.3702,
    lon: 4.8952,
    provider: "Azure",
    region: "westeurope",
  },
  {
    id: "deribit-chicago",
    name: "Deribit Chicago",
    lat: 41.8781,
    lon: -87.6298,
    provider: "Azure",
    region: "northcentralus",
  },

  // Bybit
  {
    id: "bybit-seoul",
    name: "Bybit Seoul",
    lat: 37.5665,
    lon: 126.978,
    provider: "AWS",
    region: "ap-northeast-2",
  },
  {
    id: "bybit-virginia",
    name: "Bybit Virginia",
    lat: 37.4316,
    lon: -78.6569,
    provider: "AWS",
    region: "us-east-1",
  },
  {
    id: "bybit-sydney",
    name: "Bybit Sydney",
    lat: -33.8688,
    lon: 151.2093,
    provider: "AWS",
    region: "ap-southeast-2",
  },

  // Coinbase
  {
    id: "coinbase-oregon",
    name: "Coinbase Oregon",
    lat: 45.5152,
    lon: -122.6784,
    provider: "GCP",
    region: "us-west1",
  },
  {
    id: "coinbase-iowa",
    name: "Coinbase Iowa",
    lat: 41.878,
    lon: -93.0977,
    provider: "GCP",
    region: "us-central1",
  },

  // Kraken
  {
    id: "kraken-paris",
    name: "Kraken Paris",
    lat: 48.8566,
    lon: 2.3522,
    provider: "Azure",
    region: "francecentral",
  },
  {
    id: "kraken-toronto",
    name: "Kraken Toronto",
    lat: 43.6532,
    lon: -79.3832,
    provider: "Azure",
    region: "canadacentral",
  },

  // Bitfinex
  {
    id: "bitfinex-zurich",
    name: "Bitfinex Zurich",
    lat: 47.3769,
    lon: 8.5417,
    provider: "GCP",
    region: "europe-west6",
  },

  // Gemini
  {
    id: "gemini-newyork",
    name: "Gemini New York",
    lat: 40.7128,
    lon: -74.006,
    provider: "Azure",
    region: "eastus",
  },
  {
    id: "gemini-saopaulo",
    name: "Gemini São Paulo",
    lat: -23.5505,
    lon: -46.6333,
    provider: "Azure",
    region: "brazilsouth",
  },
];

// Simulate real-time latency data
export function generateLatencyData(): { [key: string]: number } {
  const data: { [key: string]: number } = {};

  for (let i = 0; i < exchanges.length; i++) {
    for (let j = i + 1; j < exchanges.length; j++) {
      const key = `${exchanges[i].id}-${exchanges[j].id}`;
      // Base latency on geographic distance approximation
      const latDiff = Math.abs(exchanges[i].lat - exchanges[j].lat);
      const lonDiff = Math.abs(exchanges[i].lon - exchanges[j].lon);
      const distance = Math.sqrt(latDiff * latDiff + lonDiff * lonDiff);

      // Convert to approximate latency (ms)
      const baseLatency = distance * 5;
      const variance = Math.random() * 30 - 15;
      data[key] = Math.max(10, baseLatency + variance);
    }
  }

  return data;
}

// Generate historical latency data
export function generateHistoricalData(hours: number = 24) {
  const data = [];
  const now = Date.now();
  const interval = (hours * 60 * 60 * 1000) / 50; // 50 data points

  for (let i = 0; i < 50; i++) {
    const timestamp = new Date(now - (50 - i) * interval);
    const baseLatency = 50 + Math.sin(i / 5) * 20;
    const noise = Math.random() * 10;

    data.push({
      timestamp: timestamp.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      latency: baseLatency + noise,
    });
  }

  return data;
}
