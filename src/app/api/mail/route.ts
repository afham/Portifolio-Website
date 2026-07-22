import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import z from "zod";

const resend = new Resend(process.env.RESEND_API_KEY);

// In-memory rate limiting map
const senders = new Map<string, { count: number; lastReset: number }>();
const MAX_SEND_PER_IP = 5;
const RATE_LIMIT_WINDOW = 60 * 60 * 1000; // 1 hour

const contactSchema = z.object({
  name: z.string().min(1, "Name is required").max(100).trim(),
  email: z.string().email("Invalid email address").max(255),
  message: z.string().min(1, "Message is required").max(2000).trim(),
});

export async function POST(request: NextRequest) {
  const clientIp = getClientIp(request);
  if (!clientIp) {
    return NextResponse.json(
      { error: "Malformed request, please try again." },
      { status: 403 },
    );
  }

  // Rate Limiting Check
  const senderData = senders.get(clientIp);
  const now = Date.now();

  if (senderData) {
    if (now - senderData.lastReset > RATE_LIMIT_WINDOW) {
      senders.set(clientIp, { count: 0, lastReset: now });
    } else if (senderData.count >= MAX_SEND_PER_IP) {
      return NextResponse.json(
        { error: "Rate limit exceeded. Please try again in 1 hour." },
        { status: 429 },
      );
    }
  } else {
    senders.set(clientIp, { count: 0, lastReset: now });
  }

  try {
    const body = await request.json();
    const validatedData = contactSchema.parse(body);

    // Send email using Resend SDK
    const { data, error } = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>", // Default free testing address
      to: process.env.CONTACT_RECEIVER_EMAIL!,
      replyTo: validatedData.email,
      subject: `Portfolio Contact from ${validatedData.name}`,
      html: `
        <h3>New Contact Form Submission</h3>
        <p><strong>Name:</strong> ${validatedData.name}</p>
        <p><strong>Email:</strong> ${validatedData.email}</p>
        <p><strong>Message:</strong></p>
        <p>${validatedData.message.replace(/\n/g, "<br>")}</p>
      `,
    });

    if (error) {
      console.error("Resend API error:", error);
      return NextResponse.json(
        { error: "Failed to send email." },
        { status: 500 },
      );
    }

    // Increment rate limit count
    const currentSender = senders.get(clientIp)!;
    senders.set(clientIp, {
      ...currentSender,
      count: currentSender.count + 1,
    });

    return NextResponse.json(
      { message: "Email sent successfully!" },
      { status: 200 },
    );
  } catch (err) {
    console.error("SERVER ERROR DETAILED:", err); // Look at your terminal output!

    if (err instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid input data", details: err.message },
        { status: 400 },
      );
    }

    return NextResponse.json(
      {
        error: "Internal server error",
        details: err instanceof Error ? err.message : String(err),
      },
      { status: 500 },
    );
  }
}

function getClientIp(request: NextRequest): string | undefined {
  const headers = request.headers;
  const headerIP =
    headers.get("x-forwarded-for") ||
    headers.get("x-real-ip") ||
    headers.get("cf-connecting-ip");
  if (headerIP) return headerIP.split(",")[0].trim();
}
