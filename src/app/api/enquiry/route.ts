import { NextResponse } from "next/server.js";

const HUBSPOT_CONTACTS_URL = "https://api.hubapi.com/crm/v3/objects/contacts";

function sanitize(input: unknown): string {
  if (typeof input !== "string") return "";
  return input.replace(/<[^>]*>/g, "").trim().slice(0, 500);
}

function providerError(status: number, deliveryUnknown = false) {
  return NextResponse.json(
    {
      error: deliveryUnknown
        ? "We couldn't confirm whether your enquiry was delivered. Please try again later or email noel@fynx.com.au"
        : "We couldn't submit your enquiry. Please try again or email noel@fynx.com.au",
    },
    { status }
  );
}

async function readJson(response: Response): Promise<Record<string, unknown>> {
  try {
    return (await response.json()) as Record<string, unknown>;
  } catch {
    return {};
  }
}

function existingContactId(error: Record<string, unknown>): string | null {
  if (error.category !== "CONFLICT" || typeof error.message !== "string") return null;
  return error.message.match(/ID: (\d+)/)?.[1] ?? null;
}

export async function POST(request: Request) {
  try {
    // Body size guard
    const contentLength = request.headers.get("content-length");
    if (contentLength && parseInt(contentLength) > 10000) {
      return NextResponse.json({ error: "Request too large" }, { status: 413 });
    }

    let data: Record<string, unknown>;
    try {
      const parsed: unknown = await request.json();
      if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
        return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
      }
      data = parsed as Record<string, unknown>;
    } catch {
      return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
    }

    // Turnstile verification (if configured)
    const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
    if (turnstileSecret) {
      const turnstileToken =
        typeof data.turnstileToken === "string" ? data.turnstileToken.trim().slice(0, 2048) : "";
      if (!turnstileToken) {
        return NextResponse.json({ error: "CAPTCHA verification required" }, { status: 400 });
      }
      const verifyRes = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          secret: turnstileSecret,
          response: turnstileToken,
        }),
      });
      const verifyData = await verifyRes.json();
      if (!verifyData.success) {
        return NextResponse.json({ error: "CAPTCHA verification failed" }, { status: 403 });
      }
    }

    const firstName = sanitize(data.firstName);
    const lastName = sanitize(data.lastName);
    const email = sanitize(data.email);
    const phone = sanitize(data.phone);
    const audience = sanitize(data.audience);
    const message = sanitize(data.message);
    const source = sanitize(data.source);
    const page = sanitize(data.page);
    const utm_source = sanitize(data.utm_source);
    const utm_medium = sanitize(data.utm_medium);
    const utm_campaign = sanitize(data.utm_campaign);

    // Basic validation
    if (!firstName || !lastName || !email) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Email format validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 });
    }

    // A successful response means the enquiry reached the system of record.
    const hubspotToken = process.env.HUBSPOT_ACCESS_TOKEN;
    if (!hubspotToken) {
      console.error("Enquiry delivery unavailable: HubSpot is not configured");
      return providerError(503);
    }

    const contactProperties = {
      firstname: firstName,
      lastname: lastName,
      email,
      // Custom properties — create these in HubSpot first
      fynx_audience_type: audience,
      fynx_project_notes: message || "",
      fynx_source_page: page,
      fynx_form_source: source,
      ...(utm_source && { utm_source }),
      ...(utm_medium && { utm_medium }),
      ...(utm_campaign && { utm_campaign }),
    };

    const hubspotHeaders = {
      Authorization: `Bearer ${hubspotToken}`,
      "Content-Type": "application/json",
    };
    let createResponse: Response;
    try {
      createResponse = await fetch(HUBSPOT_CONTACTS_URL, {
        method: "POST",
        headers: hubspotHeaders,
        body: JSON.stringify({
          properties: {
            ...contactProperties,
            phone: phone || "",
            hs_lead_status: "NEW",
            lifecyclestage: "lead",
          },
        }),
      });
    } catch {
      console.error("Enquiry delivery status unknown: HubSpot create request failed");
      return providerError(502, true);
    }

    if (!createResponse.ok) {
      const createError = await readJson(createResponse);
      const contactId = existingContactId(createError);

      if (!contactId) {
        console.error("Enquiry delivery failed: HubSpot create rejected", {
          status: createResponse.status,
        });
        return providerError(502);
      }

      // Preserve an existing contact's lifecycle and lead status. The form only
      // refreshes their submitted details; create-only defaults stay create-only.
      let updateResponse: Response;
      try {
        updateResponse = await fetch(`${HUBSPOT_CONTACTS_URL}/${contactId}`, {
          method: "PATCH",
          headers: hubspotHeaders,
          body: JSON.stringify({
            properties: {
              ...contactProperties,
              ...(phone && { phone }),
            },
          }),
        });
      } catch {
        console.error("Enquiry delivery status unknown: HubSpot update request failed");
        return providerError(502, true);
      }

      if (!updateResponse.ok) {
        console.error("Enquiry delivery failed: HubSpot update rejected", {
          status: updateResponse.status,
        });
        return providerError(502);
      }
    }

    return NextResponse.json({ success: true });
  } catch {
    console.error("Enquiry submission failed unexpectedly");
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
