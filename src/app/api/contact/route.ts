import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const data = await req.json();
    console.log("Contact Inquiry Received:", data);

    // In a real app, you'd send an email or save to DB here

    return NextResponse.json({ success: true, message: "Inquiry received successfully" });
  } catch {
    return NextResponse.json({ success: false, error: "Failed to process inquiry" }, { status: 500 });
  }
}
