const MAX_FIELD_LENGTH = 1000;

function cleanText(value: unknown, maxLength = MAX_FIELD_LENGTH) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: "Please submit a valid form." },
      { status: 400 },
    );
  }

  if (!body || typeof body !== "object") {
    return Response.json(
      { error: "Please submit a valid form." },
      { status: 400 },
    );
  }

  const form = body as Record<string, unknown>;
  const name = cleanText(form.name, 120);
  const email = cleanText(form.email, 254);
  const type = cleanText(form.type, 120);
  const timing = cleanText(form.timing, 80);
  const otherDetails = cleanText(form.otherDetails);
  const note = cleanText(form.note);

  if (
    !name ||
    !email ||
    !type ||
    !timing ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    return Response.json(
      { error: "Please enter your name and a valid email address." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.RESEND_TO_EMAIL;
  if (!apiKey || !from || !to) {
    console.error(
      "Booking email is not configured: set the Resend environment variables.",
    );
    return Response.json(
      {
        error:
          "The booking form is temporarily unavailable. Please email me directly.",
      },
      { status: 503 },
    );
  }

  const details = [
    ["Name", name],
    ["Email", email],
    ["Project type", type],
    ["Needed", timing],
    ...(otherDetails ? [["Other requirements", otherDetails]] : []),
    ...(note ? [["About the project", note]] : []),
  ] as [string, string][];
  const text = details
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n\n");
  const rows = details
    .map(
      ([label, value]) => `
    <tr>
      <td style="padding:14px 16px;border-bottom:1px solid #e8e5dd;color:#5a6880;font-size:13px;font-weight:600;vertical-align:top;width:150px;">${escapeHtml(label)}</td>
      <td style="padding:14px 16px;border-bottom:1px solid #e8e5dd;color:#1d2520;font-size:15px;line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere;">${escapeHtml(value)}</td>
    </tr>`,
    )
    .join("");
  const html = `
    <!doctype html>
    <html lang="en">
      <body style="margin:0;padding:32px 16px;background:#f4f1eb;font-family:'Plus Jakarta Sans',Arial,sans-serif;color:#1d2520;">
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;">
          <tr><td style="padding:28px 32px;background:#315947;color:#ffffff;">
            <h1 style="margin:0;font-size:24px;line-height:1.3;font-weight:700;">New project enquiry</h1>
          </td></tr>
          <tr><td style="padding:26px 32px 12px;">
            <p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:#5a6880;">A new brief has arrived from <strong style="color:#1d2520;">${escapeHtml(name)}</strong>.</p>
            <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border:1px solid #e8e5dd;border-radius:10px;border-collapse:separate;border-spacing:0;overflow:hidden;">${rows}
            </table>
          </td></tr>
          <tr><td style="padding:20px 32px 28px;color:#5a6880;font-size:12px;line-height:1.5;">Reply directly to this email to get back to ${escapeHtml(name)}.</td></tr>
        </table>
      </body>
    </html>`;

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Project enquiry: ${type}`,
        html,
        text,
      }),
    });

    if (!resendResponse.ok) {
      console.error(
        "Resend rejected a booking email.",
        await resendResponse.text(),
      );
      return Response.json(
        { error: "Your message could not be sent. Please try again shortly." },
        { status: 502 },
      );
    }

    return Response.json({ ok: true });
  } catch (error) {
    console.error("Resend request failed.", error);
    return Response.json(
      { error: "Your message could not be sent. Please try again shortly." },
      { status: 502 },
    );
  }
}
