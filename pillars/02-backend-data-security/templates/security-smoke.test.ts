/**
 * Starter Security Smoke Test Suite (Strict TypeScript + Vitest)
 *
 * Copy into `tests/security-smoke.test.ts` and implement `SecuritySmokeAdapter`
 * for your Next.js, Astro, Cloudflare Worker, or API route handlers.
 *
 * Governed by:
 *   ../DO.md
 *   ../DONT.md
 */
import { describe, it, expect } from "vitest";

export interface HttpResponseSnapshot {
  status: number;
  headers: Record<string, string>;
  bodyText: string;
}

export interface SecuritySmokeAdapter {
  /** Allowed site origin, e.g. "https://app.arctech.cc" */
  allowedOrigin: string;

  /**
   * Call a destructive staging-only endpoint (e.g. POST /api/staff/reset-test-data)
   * while runtime config simulates production.
   */
  callStagingResetInProd: () => Promise<HttpResponseSnapshot>;

  /**
   * Call a webhook route while APP_ENV="production" and INTEGRATIONS_MODE="sandbox".
   */
  callWebhookInProdSandboxMode: () => Promise<HttpResponseSnapshot>;

  /**
   * Call a cookie-authenticated JSON mutation route with custom headers.
   */
  callProtectedMutation: (init: {
    origin?: string;
    secFetchSite?: string;
    contentType?: string;
    body?: string;
  }) => Promise<HttpResponseSnapshot>;

  /**
   * Fetch a primary HTML page and a private JSON endpoint to verify response headers.
   */
  fetchPublicHtmlPage: () => Promise<HttpResponseSnapshot>;
  fetchPrivateJsonEndpoint: () => Promise<HttpResponseSnapshot>;
  fetchStagingHtmlPage: () => Promise<HttpResponseSnapshot>;

  /**
   * Invoke an authenticated rate-limited endpoint for a specific userId and client IP.
   */
  callAuthenticatedRateLimitedRoute: (params: {
    userId: string;
    clientIp: string;
  }) => Promise<HttpResponseSnapshot>;
  /** Configured per-user burst limit for the rate-limited test route. */
  authenticatedRateLimitMax: number;

  /**
   * Invoke a signed webhook route with raw body bytes and signature/timestamp headers.
   */
  callSignedWebhook: (params: {
    rawBody: string;
    signatureHeader: string;
  }) => Promise<HttpResponseSnapshot>;
  signValidWebhook: (rawBody: string, timestampSec: number) => string;

  /**
   * Invoke an LLM or streaming route (optional: omit if repo has no LLM endpoints).
   */
  llmEndpoint?: {
    call: (params: {
      authenticated: boolean;
      userId?: string;
      payloadBytes: number;
    }) => Promise<HttpResponseSnapshot>;
    maxPayloadBytes: number;
    maxRequestsPerWindow: number;
  };
}

function getHeader(headers: Record<string, string>, name: string): string {
  const lower = name.toLowerCase();
  for (const [k, v] of Object.entries(headers)) {
    if (k.toLowerCase() === lower) {
      return v;
    }
  }
  return "";
}

/**
 * Register the baseline security smoke suite against your repo's adapter.
 */
export function registerSecuritySmokeTests(adapter: SecuritySmokeAdapter): void {
  describe("1. Production environment kill-switches", () => {
    it("returns 404 for staging-only reset endpoints in production", async () => {
      const res = await adapter.callStagingResetInProd();
      expect(res.status).toBe(404);
    });

    it("fails closed when production runs with INTEGRATIONS_MODE !== live", async () => {
      const res = await adapter.callWebhookInProdSandboxMode();
      expect([401, 403, 503]).toContain(res.status);
    });
  });

  describe("2. CSRF origin, Fetch Metadata, and Content-Type enforcement", () => {
    it("rejects cross-site mutation requests", async () => {
      const res = await adapter.callProtectedMutation({
        origin: "https://evil.example",
        secFetchSite: "cross-site",
        contentType: "application/json",
        body: "{}",
      });
      expect(res.status).toBe(403);
    });

    it("rejects headerless mutation requests missing Origin and Sec-Fetch-Site", async () => {
      const res = await adapter.callProtectedMutation({
        contentType: "application/json",
        body: "{}",
      });
      expect(res.status).toBe(403);
    });

    it("rejects non-JSON form posts on JSON mutation routes", async () => {
      const res = await adapter.callProtectedMutation({
        origin: adapter.allowedOrigin,
        secFetchSite: "same-origin",
        contentType: "application/x-www-form-urlencoded",
        body: "a=1",
      });
      expect([400, 403, 415]).toContain(res.status);
    });
  });

  describe("3. Strict CSP and HTTP response hygiene", () => {
    it("omits unsafe-inline from script-src and enforces frame-ancestors on HTML", async () => {
      const res = await adapter.fetchPublicHtmlPage();
      const csp = getHeader(res.headers, "content-security-policy");
      const nosniff = getHeader(res.headers, "x-content-type-options");

      expect(csp).toBeTruthy();
      expect(csp).not.toMatch(/script-src[^;]*'unsafe-inline'/i);
      expect(csp).toMatch(/frame-ancestors\s+('none'|'self')/i);
      expect(nosniff.toLowerCase()).toBe("nosniff");
    });

    it("marks private JSON responses private, no-store", async () => {
      const res = await adapter.fetchPrivateJsonEndpoint();
      const cacheControl = getHeader(res.headers, "cache-control").toLowerCase();

      expect(cacheControl).toContain("no-store");
    });

    it("serves X-Robots-Tag: noindex on staging deployments", async () => {
      const res = await adapter.fetchStagingHtmlPage();
      const robots = getHeader(res.headers, "x-robots-tag").toLowerCase();

      expect(robots).toContain("noindex");
    });
  });

  describe("4. Per-user authenticated rate-limit isolation", () => {
    it("throttles user A without blocking user B sharing the same office/store IP", async () => {
      const sharedIp = "203.0.113.42";
      let userALastStatus = 200;

      for (let i = 0; i <= adapter.authenticatedRateLimitMax; i += 1) {
        const res = await adapter.callAuthenticatedRateLimitedRoute({
          userId: "user-a",
          clientIp: sharedIp,
        });
        userALastStatus = res.status;
      }

      expect(userALastStatus).toBe(429);

      const userBRes = await adapter.callAuthenticatedRateLimitedRoute({
        userId: "user-b",
        clientIp: sharedIp,
      });
      expect(userBRes.status).not.toBe(429);
    });
  });

  describe("5. Webhook HMAC raw-body and replay protection", () => {
    it("rejects tampered payloads signed for a different raw body", async () => {
      const nowSec = Math.floor(Date.now() / 1000);
      const originalBody = JSON.stringify({ id: "evt_1", amount: 100 });
      const tamperedBody = JSON.stringify({ id: "evt_1", amount: 99999 });
      const sig = adapter.signValidWebhook(originalBody, nowSec);

      const res = await adapter.callSignedWebhook({
        rawBody: tamperedBody,
        signatureHeader: sig,
      });
      expect([400, 401, 403]).toContain(res.status);
    });

    it("rejects replayed signatures older than the 300-second tolerance window", async () => {
      const staleSec = Math.floor(Date.now() / 1000) - 900;
      const body = JSON.stringify({ id: "evt_stale", amount: 100 });
      const sig = adapter.signValidWebhook(body, staleSec);

      const res = await adapter.callSignedWebhook({
        rawBody: body,
        signatureHeader: sig,
      });
      expect([400, 401, 403]).toContain(res.status);
    });
  });

  if (adapter.llmEndpoint) {
    const llm = adapter.llmEndpoint;

    describe("6. LLM and streaming endpoint boundaries", () => {
      it("rejects unauthenticated requests to protected LLM routes", async () => {
        const res = await llm.call({
          authenticated: false,
          payloadBytes: 128,
        });
        expect([401, 403]).toContain(res.status);
      });

      it("rejects oversized prompt payloads above maxPayloadBytes", async () => {
        const res = await llm.call({
          authenticated: true,
          userId: "user-llm-size",
          payloadBytes: llm.maxPayloadBytes + 1024,
        });
        expect([400, 413]).toContain(res.status);
      });

      it("enforces per-user request quotas with 429", async () => {
        let lastStatus = 200;
        for (let i = 0; i <= llm.maxRequestsPerWindow; i += 1) {
          const res = await llm.call({
            authenticated: true,
            userId: "user-llm-quota",
            payloadBytes: 128,
          });
          lastStatus = res.status;
        }
        expect(lastStatus).toBe(429);
      });
    });
  }
}
