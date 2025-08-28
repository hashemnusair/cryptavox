const COINGECKO_API = 'https://api.coingecko.com/api/v3';

export class CoinGeckoService {
  private static instance: CoinGeckoService;
  private lastCoinsFetchMs = 0;
  private cachedCoins: any[] = [];
  private readonly minFetchIntervalMs = 10000; // 10s cooldown to avoid rate limits

  public static getInstance(): CoinGeckoService {
    if (!CoinGeckoService.instance) {
      CoinGeckoService.instance = new CoinGeckoService();
    }
    return CoinGeckoService.instance;
  }

  private getApiKey(): string | undefined {
    // Support multiple env var names
    return (
      (import.meta as any)?.env?.VITE_COINGECKO_API_KEY ||
      (import.meta as any)?.env?.VITE_CG_API_KEY ||
      (import.meta as any)?.env?.VITE_CG_DEMO_API_KEY
    );
  }

  private async fetchJson(url: string): Promise<any> {
    const headers: Record<string, string> = { accept: 'application/json' };
    const apiKey = this.getApiKey();
    if (apiKey) {
      // CoinGecko accepts either of these depending on plan
      headers['x-cg-demo-api-key'] = apiKey;
      headers['x-cg-api-key'] = apiKey;
    }
    const response = await fetch(url, { headers });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  }

  private readCache<T>(key: string, maxAgeMs: number): T | null {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (Date.now() - (parsed.timestamp || 0) > maxAgeMs) return null;
      return parsed.data as T;
    } catch {
      return null;
    }
  }

  private writeCache<T>(key: string, data: T): void {
    try {
      localStorage.setItem(key, JSON.stringify({ timestamp: Date.now(), data }));
    } catch {}
  }

  async getCoins(limit: number = 50): Promise<any[]> {
    const now = Date.now();
    const cacheKey = `cg:coins:usd:${limit}`;
    if (now - this.lastCoinsFetchMs < this.minFetchIntervalMs) {
      const cached = this.cachedCoins.length ? this.cachedCoins : this.readCache<any[]>(cacheKey, 60_000);
      if (cached) return cached;
    }
    try {
      const data = await this.fetchJson(
        `${COINGECKO_API}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${limit}&page=1&sparkline=false&price_change_percentage=24h`
      );
      if (Array.isArray(data) && data.length) {
        this.lastCoinsFetchMs = now;
        this.cachedCoins = data;
        this.writeCache(cacheKey, data);
        return data;
      }
      // Fall back to cache if API returned empty
      const cached = this.cachedCoins.length ? this.cachedCoins : this.readCache<any[]>(cacheKey, 300_000);
      return cached || [];
    } catch (error) {
      console.error('Failed to fetch coins:', error);
      const cached = this.cachedCoins.length ? this.cachedCoins : this.readCache<any[]>(cacheKey, 300_000);
      return cached || [];
    }
  }

  async getMarketsForIds(ids: string[]): Promise<any[]> {
    try {
      return await this.fetchJson(
        `${COINGECKO_API}/coins/markets?vs_currency=usd&ids=${ids.join(',')}&order=market_cap_desc&sparkline=false&price_change_percentage=24h`
      );
    } catch (error) {
      console.error('Failed to fetch markets for ids:', error);
      return [];
    }
  }

  async getCoinPrice(coinId: string): Promise<number> {
    try {
      const data = await this.fetchJson(
        `${COINGECKO_API}/simple/price?ids=${coinId}&vs_currencies=usd`
      );
      return data[coinId]?.usd || 0;
    } catch (error) {
      console.error(`Failed to fetch price for ${coinId}:`, error);
      return 0;
    }
  }

  async getMultipleCoinPrices(coinIds: string[]): Promise<Record<string, number>> {
    try {
      const data = await this.fetchJson(
        `${COINGECKO_API}/simple/price?ids=${coinIds.join(',')}&vs_currencies=usd`
      );
      const prices: Record<string, number> = {};
      for (const coinId of coinIds) {
        prices[coinId] = data[coinId]?.usd || 0;
      }
      return prices;
    } catch (error) {
      console.error('Failed to fetch multiple coin prices:', error);
      return {};
    }
  }
}