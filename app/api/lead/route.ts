import { NextResponse } from "next/server";
import { createLead } from "@/src/models/userModel";
import { sendLeadEmail } from "@/src/config/mail";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email, website, message } = body ?? {};

    if (!name || !phone || !email || !message) {
      return NextResponse.json(
        { error: "Name, phone, email, and message are required." },
        { status: 400 }
      );
    }

    await createLead({ name, phone, email, website, message });
    await sendLeadEmail({ name, phone, email, website, message });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Lead submission error:", error);
    return NextResponse.json(
      { error: "Failed to save lead. Please try again." },
      { status: 500 }
    );
  }
}
