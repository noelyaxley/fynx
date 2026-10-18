import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import { POST } from "./route.ts";

const originalFetch = globalThis.fetch;
const originalHubspotToken = process.env.HUBSPOT_ACCESS_TOKEN;
const originalTurnstileSecret = process.env.TURNSTILE_SECRET_KEY;
const originalConsoleError = console.error;

const enquiry = {
  firstName: "Taylor",
  lastName: "Morgan",
  email: "taylor@example.com",
  phone: "0400000000",
  audience: "homeowner",
  message: "A modular home project",
  source: "contact-page",
  page: "/contact",
};

type FetchCall = [RequestInfo | URL, RequestInit | undefined];

function request(body: unknown = enquiry) {
  return new Request("https://fynx.com.au/api/enquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

function response(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function mockFetch(...responses: Response[]) {
  const calls: FetchCall[] = [];
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    calls.push([input, init]);
    const next = responses.shift();
    if (!next) throw new Error("Unexpected fetch call");
    return next;
  }) as typeof fetch;
  return calls;
}

function restoreEnv(name: "HUBSPOT_ACCESS_TOKEN" | "TURNSTILE_SECRET_KEY", value: string | undefined) {
  if (value === undefined) delete process.env[name];
  else process.env[name] = value;
}

afterEach(() => {
  globalThis.fetch = originalFetch;
  console.error = originalConsoleError;
  restoreEnv("HUBSPOT_ACCESS_TOKEN", originalHubspotToken);
  restoreEnv("TURNSTILE_SECRET_KEY", originalTurnstileSecret);
});

describe("POST /api/enquiry", () => {
  it("returns success only after HubSpot creates the contact", async () => {
    process.env.HUBSPOT_ACCESS_TOKEN = "test-token";
    delete process.env.TURNSTILE_SECRET_KEY;
    const calls = mockFetch(response({ id: "123" }, 201));

    const result = await POST(request());

    assert.equal(result.status, 200);
    assert.deepEqual(await result.json(), { success: true });
    assert.equal(calls.length, 1);
    const createBody = JSON.parse(calls[0][1]?.body as string);
    assert.equal(createBody.properties.email, enquiry.email);
    assert.equal(createBody.properties.hs_lead_status, "NEW");
    assert.equal(createBody.properties.lifecyclestage, "lead");
  });

  it("returns 503 without logging visitor details when HubSpot is not configured", async () => {
    delete process.env.HUBSPOT_ACCESS_TOKEN;
    delete process.env.TURNSTILE_SECRET_KEY;
    const logs: unknown[][] = [];
    console.error = (...args: unknown[]) => void logs.push(args);
    const calls = mockFetch();

    const result = await POST(request());

    assert.equal(result.status, 503);
    assert.equal(calls.length, 0);
    assert.doesNotMatch(JSON.stringify(logs), new RegExp(enquiry.email));
    assert.doesNotMatch(JSON.stringify(logs), new RegExp(enquiry.message));
  });

  it("returns 400 for malformed JSON without logging the request body", async () => {
    delete process.env.TURNSTILE_SECRET_KEY;
    const logs: unknown[][] = [];
    console.error = (...args: unknown[]) => void logs.push(args);
    const malformedBody = `{"email":"${enquiry.email}"`;
    const malformedRequest = new Request("https://fynx.com.au/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: malformedBody,
    });

    const result = await POST(malformedRequest);

    assert.equal(result.status, 400);
    assert.deepEqual(logs, []);
  });

  it("returns 400 for a null JSON body", async () => {
    delete process.env.TURNSTILE_SECRET_KEY;

    const result = await POST(request(null));

    assert.equal(result.status, 400);
  });

  it("returns 400 for an array JSON body", async () => {
    delete process.env.TURNSTILE_SECRET_KEY;

    const result = await POST(request([enquiry]));

    assert.equal(result.status, 400);
  });

  it("returns 502 when HubSpot rejects a new contact", async () => {
    process.env.HUBSPOT_ACCESS_TOKEN = "test-token";
    delete process.env.TURNSTILE_SECRET_KEY;
    console.error = () => undefined;
    mockFetch(response({ category: "VALIDATION_ERROR" }, 400));

    const result = await POST(request());

    assert.equal(result.status, 502);
  });

  it("updates a conflicting contact without resetting lifecycle fields", async () => {
    process.env.HUBSPOT_ACCESS_TOKEN = "test-token";
    delete process.env.TURNSTILE_SECRET_KEY;
    const calls = mockFetch(
      response({ category: "CONFLICT", message: "Contact already exists. Existing ID: 456" }, 409),
      response({ id: "456" }, 200)
    );

    const result = await POST(request());

    assert.equal(result.status, 200);
    assert.equal(calls.length, 2);
    assert.equal(calls[1][0], "https://api.hubapi.com/crm/v3/objects/contacts/456");
    const updateBody = JSON.parse(calls[1][1]?.body as string);
    assert.equal("hs_lead_status" in updateBody.properties, false);
    assert.equal("lifecyclestage" in updateBody.properties, false);
    assert.equal(updateBody.properties.email, enquiry.email);
  });

  it("does not clear a stored phone when a duplicate enquiry omits it", async () => {
    process.env.HUBSPOT_ACCESS_TOKEN = "test-token";
    delete process.env.TURNSTILE_SECRET_KEY;
    const calls = mockFetch(
      response({ category: "CONFLICT", message: "Existing ID: 456" }, 409),
      response({ id: "456" }, 200)
    );

    const result = await POST(request({ ...enquiry, phone: "" }));

    assert.equal(result.status, 200);
    const updateBody = JSON.parse(calls[1][1]?.body as string);
    assert.equal("phone" in updateBody.properties, false);
  });

  it("returns 502 when the existing contact update fails", async () => {
    process.env.HUBSPOT_ACCESS_TOKEN = "test-token";
    delete process.env.TURNSTILE_SECRET_KEY;
    console.error = () => undefined;
    mockFetch(
      response({ category: "CONFLICT", message: "Existing ID: 456" }, 409),
      response({ message: "unavailable" }, 503)
    );

    const result = await POST(request());

    assert.equal(result.status, 502);
  });

  it("reports an unknown delivery outcome without logging a network exception", async () => {
    process.env.HUBSPOT_ACCESS_TOKEN = "test-token";
    delete process.env.TURNSTILE_SECRET_KEY;
    const logs: unknown[][] = [];
    console.error = (...args: unknown[]) => void logs.push(args);
    globalThis.fetch = (async () => {
      throw new Error(`request failed for ${enquiry.email}: ${enquiry.message}`);
    }) as typeof fetch;

    const result = await POST(request());
    const resultBody = await result.json();

    assert.equal(result.status, 502);
    assert.match(resultBody.error, /couldn't confirm whether your enquiry was delivered/i);
    assert.doesNotMatch(JSON.stringify(logs), new RegExp(enquiry.email));
    assert.doesNotMatch(JSON.stringify(logs), new RegExp(enquiry.message));
  });

  it("does not call HubSpot when Turnstile rejects the submission", async () => {
    process.env.HUBSPOT_ACCESS_TOKEN = "test-token";
    process.env.TURNSTILE_SECRET_KEY = "turnstile-secret";
    const calls = mockFetch(response({ success: false }, 200));

    const result = await POST(request({ ...enquiry, turnstileToken: "invalid-token" }));

    assert.equal(result.status, 403);
    assert.equal(calls.length, 1);
  });
});
