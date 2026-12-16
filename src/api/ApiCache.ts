import { DEFAULT_CACHE_TTL_MS } from "../shared/typings/ConfigEnvironment";

type CacheEntry = {
  value: unknown;
  expiresAt: number;
};

export type CacheOptions = {
  ttlMs?: number;
  forceRefresh?: boolean;
};

const cache = new Map<string, CacheEntry>();

const inflightRequests = new Map<string, Promise<unknown>>();

export const clearApiCache = (): void => {
  cache.clear();
  inflightRequests.clear();
};

export const getCachedRequest = async <Output>(
  key: string,
  load: () => Promise<Output>,
  options?: CacheOptions,
): Promise<Output> => {
  const ttlMs = options?.ttlMs ?? DEFAULT_CACHE_TTL_MS;

  console.log("DEFAULT TTL =", DEFAULT_CACHE_TTL_MS);
  console.log("TTL UTILIZADO =", ttlMs);
  console.log("TIPO DO TTL =", typeof ttlMs);
  console.log("TTL VÁLIDO =", Number.isFinite(ttlMs));

  if (!Number.isFinite(ttlMs) || ttlMs <= 0) {
    return load();
  }

  const inflight = inflightRequests.get(key);

  if (inflight) {
    return inflight as Promise<Output>;
  }

  const cached = cache.get(key);

  if (!options?.forceRefresh && cached && cached.expiresAt > Date.now()) {
    return cached.value as Output;
  }

  cache.delete(key);

  const request: Promise<Output> = load()
    .then((data) => {
      if (inflightRequests.get(key) === request) {
        cache.set(key, {
          value: data,
          expiresAt: Date.now() + ttlMs,
        });
      }

      return data;
    })
    .finally(() => {
      if (inflightRequests.get(key) === request) {
        inflightRequests.delete(key);
      }
    });

  inflightRequests.set(key, request);

  return request;
};
