import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    // Simple mock AI response logic
    let reply = "That's an interesting question about our services. At YG SoftX, we specialize in cutting-edge AI integrations and high-performance engineering. How can we help you specifically with that?";

    if (message.toLowerCase().includes("pricing") || message.toLowerCase().includes("quote")) {
      reply = "Our pricing is tailored to the specific needs and scale of your project. I recommend using our 'Get a Quote' form or contacting our sales team for a detailed proposal.";
    } else if (message.toLowerCase().includes("tech") || message.toLowerCase().includes("stack")) {
      reply = "We primarily use Next.js, React, TypeScript, and Python for our core development, backed by AWS infrastructure and custom LLM models.";
    }

    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
