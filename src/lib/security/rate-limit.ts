type Bucket = {
  timestamps: number[];
};

const buckets = new Map<string, Bucket>();

/** Best-effort client IP from reverse-proxy headers. */
export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "unknown";
}

function pruneExpired(bucket: Bucket, now: number, windowMs: number): void {
  bucket.timestamps = bucket.timestamps.filter((ts) => now - ts < windowMs);
}

/** Drop empty / fully expired buckets so the map does not grow unbounded. */
function sweepStaleBuckets(now: number, windowMs: number): void {
  for (const [key, bucket] of buckets) {
    pruneExpired(bucket, now, windowMs);
    if (bucket.timestamps.length === 0) {
      buckets.delete(key);
    }
  }
}

/**
 * Sliding-window rate limit per key (typically `route:ip`).
 * @returns `true` when the request is allowed, `false` when limited.
 */
export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number,
): boolean {
  const now = Date.now();
  sweepStaleBuckets(now, windowMs);

  const bucket = buckets.get(key) ?? { timestamps: [] };
  pruneExpired(bucket, now, windowMs);

  if (bucket.timestamps.length >= limit) {
    buckets.set(key, bucket);
    return false;
  }

  bucket.timestamps.push(now);
  buckets.set(key, bucket);
  return true;
}

export function rateLimitResponse(retryAfterSec = 900) {
  return Response.json(
    { error: "Too many requests. Please try again later." },
    {
      status: 429,
      headers: { "Retry-After": String(retryAfterSec) },
    },
  );
}
