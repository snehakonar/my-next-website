import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { token } = await req.json();

  // Securely pull the secret key from your .env file instead of hardcoding it
  const secretKey = process.env.RECAPTCHA_SECRET_KEY;

  // Safety check to ensure the key exists in your environment
  if (!secretKey) {
    console.error("Missing RECAPTCHA_SECRET_KEY in environment variables.");
    return NextResponse.json(
      { success: false, errors: ["Server configuration error"] },
      { status: 500 }
    );
  }

  // Send the token to Google's reCAPTCHA verification API
  const verifyURL = `https://www.google.com/recaptcha/api/siteverify?secret=${secretKey}&response=${token}`;

  try {
    const googleResponse = await fetch(verifyURL, {
      method: "POST",
    });

    const data = await googleResponse.json();

    if (data.success) {
      return NextResponse.json({ success: true });
    } else {
      return NextResponse.json(
        { success: false, errors: data["error-codes"] || [] },
        { status: 400 }
      );
    }
  } catch (error) {
    console.error("Failed to verify reCAPTCHA:", error);
    return NextResponse.json(
      { success: false, errors: ["Failed to connect to reCAPTCHA service"] },
      { status: 500 }
    );
  }
}