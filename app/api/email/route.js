import { Resend } from "resend";
import WelcomeTemplate from "@/components/emails/WelcomeTemplate";
import { NextResponse } from "next/server";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Please submit a valid contact form." }, { status: 400 });
  }

  const { u_name, u_email, u_phone, u_message } = body;
  if (!u_name?.trim() || !u_email?.trim() || !u_message?.trim()) {
    return NextResponse.json(
      { error: "Name, email, and message are required." },
      { status: 400 }
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(u_email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  const fromEmail = process.env.RESEND_FROM || "Portfolio <onboarding@resend.dev>";
  const adminEmail = process.env.CONTACT_EMAIL || "rmshelar11@gmail.com";
  const resendApiKey = process.env.RESEND_API_KEY;

  if (!resendApiKey) {
    return NextResponse.json(
      { error: "Email delivery is not configured. Please try again later." },
      { status: 500 }
    );
  }

  const resend = new Resend(resendApiKey);

  try {
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [adminEmail],
      replyTo: u_email,
      subject: "Portfolio Contact Enquiry",
      react: WelcomeTemplate({
        u_name,
        u_email,
        u_phone,
        u_message,
        u_user: "admin",
        adminEmail,
      }),
    });

    if (error) {
      console.error("Contact email delivery failed:", error);
      return NextResponse.json(
        { error: "Your message could not be sent. Please try again later." },
        { status: 502 }
      );
    }

    return NextResponse.json({ status: 200 });
  } catch (error) {
    console.error("Contact email delivery failed:", error);
    return NextResponse.json(
      { error: "Your message could not be sent. Please try again later." },
      { status: 502 }
    );
  }
}
