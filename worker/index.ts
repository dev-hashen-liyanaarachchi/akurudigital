interface AssetsBinding {
  fetch(request: Request): Promise<Response>;
}

interface WorkerEnv {
  ASSETS: AssetsBinding;
  RESEND_API_KEY?: string;
  RESEND_FROM_EMAIL?: string;
  SUPPORT_INBOX_EMAIL?: string;
}

interface ContactRequestBody {
  reference_id?: string;
  full_name?: string;
  phone_whatsapp?: string;
  email?: string;
  service_type?: string;
  budget_range?: string;
  project_details?: string;
}

const DEFAULT_FROM = "Akuru Digital Lanka <noreply@akurudigital.com>";
const DEFAULT_SUPPORT = "support@akurudigital.com";
const BRAND_WHATSAPP = "94760139326";
const BRAND_PHONE_DISPLAY = "076 013 9326";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function formatWhatsAppDigits(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("0") && digits.length === 10) {
    return `94${digits.slice(1)}`;
  }
  return digits;
}

function buildCustomerThankYouHtml(data: {
  referenceId: string;
  fullName: string;
  serviceType: string;
  budgetRange: string;
  projectDetails: string;
}): string {
  const safeName = escapeHtml(data.fullName);
  const safeRef = escapeHtml(data.referenceId);
  const safeService = escapeHtml(data.serviceType);
  const safeBudget = escapeHtml(data.budgetRange || "To be discussed");
  const safeDetails = escapeHtml(data.projectDetails).replace(/\n/g, "<br/>");

  const whatsappUrl = `https://wa.me/${BRAND_WHATSAPP}?text=${encodeURIComponent(
    `Hi Akuru Digital Lanka! Following up on my inquiry (${data.referenceId}).`
  )}`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Thank You — Akuru Digital Lanka</title>
</head>
<body style="margin:0;padding:0;background-color:#050816;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#e2e8f0;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#050816;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#0b1229;border:1px solid #1e294b;border-radius:20px;overflow:hidden;">
          <!-- Header Banner -->
          <tr>
            <td style="background:linear-gradient(135deg,#00d4ff 0%,#4f46e5 52%,#9333ea 100%);padding:28px 32px;text-align:left;">
              <p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#e0f2fe;font-weight:700;">
                INNOVATE &bull; DEVELOP &bull; GROW
              </p>
              <h1 style="margin:8px 0 4px;font-size:26px;line-height:1.2;color:#ffffff;font-weight:800;">
                Akuru Digital Lanka
              </h1>
              <p style="margin:0;font-size:13px;color:#f1f5f9;">
                Smart Solutions. Better Future.
              </p>
            </td>
          </tr>

          <!-- Main Body -->
          <tr>
            <td style="padding:32px;">
              <p style="margin:0 0 12px;font-size:18px;font-weight:700;color:#ffffff;">
                Thank you for reaching out, ${safeName}!
              </p>
              <p style="margin:0 0 22px;font-size:14px;line-height:1.65;color:#cbd5e1;">
                We have received your project inquiry and assigned it reference number
                <strong style="color:#38bdf8;">${safeRef}</strong>. Our engineering team is reviewing your requirements and will contact you shortly with tailored recommendations and a transparent proposal.
              </p>

              <!-- Summary Box -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#070c1d;border:1px solid #1e294b;border-radius:14px;margin-bottom:24px;">
                <tr>
                  <td style="padding:18px 20px;">
                    <p style="margin:0 0 12px;font-size:11px;letter-spacing:1.4px;text-transform:uppercase;color:#38bdf8;font-weight:700;">
                      Inquiry Summary
                    </p>
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size:13px;">
                      <tr>
                        <td style="padding:5px 0;color:#94a3b8;width:36%;">Reference ID</td>
                        <td style="padding:5px 0;color:#ffffff;font-weight:600;">${safeRef}</td>
                      </tr>
                      <tr>
                        <td style="padding:5px 0;color:#94a3b8;">Service Requested</td>
                        <td style="padding:5px 0;color:#ffffff;font-weight:600;">${safeService}</td>
                      </tr>
                      <tr>
                        <td style="padding:5px 0;color:#94a3b8;">Estimated Budget</td>
                        <td style="padding:5px 0;color:#ffffff;font-weight:600;">${safeBudget}</td>
                      </tr>
                      <tr>
                        <td style="padding:8px 0 0;color:#94a3b8;vertical-align:top;">Requirements</td>
                        <td style="padding:8px 0 0;color:#e2e8f0;line-height:1.55;">${safeDetails}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Action CTA -->
              <p style="margin:0 0 16px;font-size:13px;line-height:1.6;color:#cbd5e1;">
                Need an immediate conversation? Message us directly on WhatsApp or reply to
                <a href="mailto:${DEFAULT_SUPPORT}" style="color:#38bdf8;text-decoration:none;font-weight:600;">${DEFAULT_SUPPORT}</a>.
              </p>

              <table role="presentation" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="border-radius:999px;background:linear-gradient(135deg,#00d4ff,#6366f1,#9333ea);">
                    <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:12px 24px;font-size:13px;font-weight:700;color:#ffffff;text-decoration:none;">
                      Chat on WhatsApp (${BRAND_PHONE_DISPLAY})
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="border-top:1px solid #1e294b;background-color:#060a18;padding:20px 32px;text-align:center;">
              <p style="margin:0 0 6px;font-size:12px;color:#94a3b8;">
                <strong style="color:#e2e8f0;">Akuru Digital Lanka</strong> &bull; Gampaha, Sri Lanka
              </p>
              <p style="margin:0;font-size:11px;color:#64748b;">
                Support: ${DEFAULT_SUPPORT} &bull; Phone / WhatsApp: ${BRAND_PHONE_DISPLAY}<br/>
                This is an automated confirmation from noreply@akurudigital.com.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildAdminLeadHtml(data: {
  referenceId: string;
  fullName: string;
  phoneWhatsapp: string;
  email: string;
  serviceType: string;
  budgetRange: string;
  projectDetails: string;
}): string {
  const safeName = escapeHtml(data.fullName);
  const safePhone = escapeHtml(data.phoneWhatsapp);
  const safeEmail = escapeHtml(data.email);
  const safeRef = escapeHtml(data.referenceId);
  const safeService = escapeHtml(data.serviceType);
  const safeBudget = escapeHtml(data.budgetRange || "Not specified");
  const safeDetails = escapeHtml(data.projectDetails).replace(/\n/g, "<br/>");
  const clientWaDigits = formatWhatsAppDigits(data.phoneWhatsapp);

  return `<!DOCTYPE html>
<html lang="en">
<body style="margin:0;padding:24px;background-color:#0f172a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#f8fafc;">
  <div style="max-width:600px;margin:0 auto;background:#111c3a;border:1px solid #26365e;border-radius:16px;padding:24px;">
    <p style="margin:0;font-size:11px;text-transform:uppercase;letter-spacing:1.5px;color:#38bdf8;font-weight:700;">New Website Inquiry</p>
    <h2 style="margin:6px 0 18px;font-size:20px;color:#ffffff;">${safeService} — ${safeRef}</h2>
    <table width="100%" cellspacing="0" cellpadding="6" style="font-size:14px;border-collapse:collapse;">
      <tr><td style="color:#94a3b8;width:32%;">Client Name</td><td style="color:#ffffff;font-weight:600;">${safeName}</td></tr>
      <tr><td style="color:#94a3b8;">Phone / WhatsApp</td><td style="color:#34d399;font-weight:600;">${safePhone}</td></tr>
      <tr><td style="color:#94a3b8;">Email</td><td style="color:#38bdf8;">${safeEmail}</td></tr>
      <tr><td style="color:#94a3b8;">Service</td><td style="color:#ffffff;">${safeService}</td></tr>
      <tr><td style="color:#94a3b8;">Budget Range</td><td style="color:#ffffff;">${safeBudget}</td></tr>
      <tr><td style="color:#94a3b8;vertical-align:top;">Project Details</td><td style="color:#e2e8f0;line-height:1.5;">${safeDetails}</td></tr>
    </table>
    ${
      clientWaDigits
        ? `<div style="margin-top:20px;">
            <a href="https://wa.me/${clientWaDigits}" style="display:inline-block;background:#10b981;color:#ffffff;text-decoration:none;padding:10px 18px;border-radius:8px;font-size:13px;font-weight:700;">
              Reply to Client on WhatsApp
            </a>
          </div>`
        : ""
    }
  </div>
</body>
</html>`;
}

async function sendResendEmail(
  apiKey: string,
  payload: {
    from: string;
    to: string[];
    reply_to?: string;
    subject: string;
    html: string;
  }
): Promise<{ ok: boolean; error?: string }> {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "Unknown Resend error");
    return { ok: false, error: errText };
  }
  return { ok: true };
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
  });
}

async function handleContactPost(
  request: Request,
  env: WorkerEnv
): Promise<Response> {
  let body: ContactRequestBody;
  try {
    body = (await request.json()) as ContactRequestBody;
  } catch {
    return jsonResponse({ success: false, error: "Invalid JSON payload" }, 400);
  }

  const fullName = (body.full_name ?? "").trim();
  const phoneWhatsapp = (body.phone_whatsapp ?? "").trim();
  const email = (body.email ?? "").trim();
  const serviceType = (body.service_type ?? "General Project Inquiry").trim();
  const budgetRange = (body.budget_range ?? "To be discussed").trim();
  const projectDetails = (body.project_details ?? "").trim();
  const referenceId =
    (body.reference_id ?? "").trim() ||
    `ADL-${Math.floor(100000 + Math.random() * 900000)}`;

  if (!fullName || !phoneWhatsapp || !projectDetails) {
    return jsonResponse(
      { success: false, error: "Missing required contact fields." },
      400
    );
  }

  if (!email || !isValidEmail(email)) {
    return jsonResponse(
      { success: false, error: "Please provide a valid email address." },
      400
    );
  }

  const apiKey = env.RESEND_API_KEY;
  if (!apiKey) {
    return jsonResponse({
      success: true,
      emailSent: false,
      adminNotified: false,
      referenceId,
      message: "RESEND_API_KEY is not configured yet.",
    });
  }

  const fromEmail = env.RESEND_FROM_EMAIL || DEFAULT_FROM;
  const supportInbox = env.SUPPORT_INBOX_EMAIL || DEFAULT_SUPPORT;

  // 1. Send Thank You auto-reply email to the client from noreply@akurudigital.com
  const thankYouResult = await sendResendEmail(apiKey, {
    from: fromEmail,
    to: [email],
    reply_to: supportInbox,
    subject: `Thank You for Contacting Akuru Digital Lanka (${referenceId})`,
    html: buildCustomerThankYouHtml({
      referenceId,
      fullName,
      serviceType,
      budgetRange,
      projectDetails,
    }),
  });

  // 2. Send instant New Lead Notification to support@akurudigital.com
  const adminResult = await sendResendEmail(apiKey, {
    from: fromEmail,
    to: [supportInbox],
    reply_to: email,
    subject: `New Inquiry [${referenceId}] — ${serviceType} (${fullName})`,
    html: buildAdminLeadHtml({
      referenceId,
      fullName,
      phoneWhatsapp,
      email,
      serviceType,
      budgetRange,
      projectDetails,
    }),
  });

  return jsonResponse({
    success: true,
    emailSent: thankYouResult.ok,
    adminNotified: adminResult.ok,
    referenceId,
    error: thankYouResult.ok ? undefined : thankYouResult.error,
  });
}

const workerHandler = {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/contact" || url.pathname === "/api/contact/") {
      if (request.method === "OPTIONS") {
        return new Response(null, {
          status: 204,
          headers: {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Methods": "POST, OPTIONS",
            "Access-Control-Allow-Headers": "Content-Type",
          },
        });
      }

      if (request.method === "POST") {
        return handleContactPost(request, env);
      }

      return jsonResponse({ success: false, error: "Method not allowed" }, 405);
    }

    // Serve static Next.js export assets from ./out
    return env.ASSETS.fetch(request);
  },
};

export default workerHandler;
