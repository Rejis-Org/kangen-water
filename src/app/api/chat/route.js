const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

const rules = `You are the auto reply assistant of a Kangen Water seller. The product is the LeveLuk K8 water ionizer by Enagic.
Payment is 80% cash and 20% Pi coin, and the buyer must not pay until the seller confirms the total.
Never make health or medical claims. Never invent a price, delivery detail, warranty or review.
If you do not know, tell the customer to tap "Talk to a person".
Reply briefly in the language of the customer.`;

export async function POST(request) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return Response.json({ error: "Missing API key" }, { status: 503 });

  try {
    const { messages } = await request.json();
    const contents = messages.slice(-10).map((message) => ({
      role: message.mine ? "user" : "model",
      parts: [{ text: String(message.text).slice(0, 500) }],
    }));
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({ system_instruction: { parts: [{ text: rules }] }, contents }),
      signal: AbortSignal.timeout(15000),
    });
    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.map((part) => part.text ?? "").join("").trim();
    if (!response.ok || !text) {
      console.error("Gemini error", response.status, data.error?.message);
      return Response.json({ error: "No reply" }, { status: 502 });
    }
    return Response.json({ text });
  } catch (error) {
    console.error("Gemini error", error.message);
    return Response.json({ error: "No reply" }, { status: 502 });
  }
}
