import { NextResponse } from "next/server";

/* ---------- helpers ---------- */
function generateSparkline(base: number, points = 24): number[] {
  const data: number[] = [];
  let price = base;
  for (let i = 0; i < points; i++) {
    price += (Math.random() - 0.48) * (base * 0.003);
    data.push(Math.round(price));
  }
  return data;
}

function simulatePrice(base: number, volatility = 0.005) {
  const change = (Math.random() - 0.48) * base * volatility;
  const price = base + change;
  const changePercent = (change / base) * 100;
  return {
    price: Math.round(price),
    change: Math.round(change),
    changePercent: +changePercent.toFixed(2),
    high24h: Math.round(price * 1.008),
    low24h: Math.round(price * 0.992),
    sparkline: generateSparkline(price),
  };
}

/* ---------- route handler ---------- */
export const dynamic = "force-dynamic";

export async function GET() {
  const apiKey = process.env.GOLDAPI_KEY;

  // Try live API first
  if (apiKey && apiKey !== "goldapi-demo") {
    try {
      const [goldRes, silverRes] = await Promise.all([
        fetch("https://www.goldapi.io/api/XAU/INR", {
          headers: { "x-access-token": apiKey },
          next: { revalidate: 0 },
        }),
        fetch("https://www.goldapi.io/api/XAG/INR", {
          headers: { "x-access-token": apiKey },
          next: { revalidate: 0 },
        }),
      ]);

      if (goldRes.ok && silverRes.ok) {
        const goldData = await goldRes.json();
        const silverData = await silverRes.json();

        // goldapi returns per troy ounce; convert to per 10g
        const ozToGram = 31.1035;
        const goldPer10g = (goldData.price / ozToGram) * 10;
        const silverPer10g = (silverData.price / ozToGram) * 10;

        return NextResponse.json({
          source: "live",
          timestamp: Date.now(),
          gold: {
            metal: "gold",
            price: Math.round(goldPer10g),
            change: Math.round(goldData.ch / ozToGram * 10),
            changePercent: +goldData.chp.toFixed(2),
            high24h: Math.round((goldData.high_price || goldData.price * 1.005) / ozToGram * 10),
            low24h: Math.round((goldData.low_price || goldData.price * 0.995) / ozToGram * 10),
            sparkline: generateSparkline(goldPer10g),
          },
          silver: {
            metal: "silver",
            price: Math.round(silverPer10g),
            change: Math.round(silverData.ch / ozToGram * 10),
            changePercent: +silverData.chp.toFixed(2),
            high24h: Math.round((silverData.high_price || silverData.price * 1.005) / ozToGram * 10),
            low24h: Math.round((silverData.low_price || silverData.price * 0.995) / ozToGram * 10),
            sparkline: generateSparkline(silverPer10g),
          },
          platinum: {
            metal: "platinum",
            ...simulatePrice(30000, 0.004),
          },
        });
      }
    } catch {
      // Fall through to simulation
    }
  }

  // Simulated fallback
  return NextResponse.json({
    source: "simulated",
    timestamp: Date.now(),
    gold: { metal: "gold", ...simulatePrice(72500) },
    silver: { metal: "silver", ...simulatePrice(85000, 0.006) },
    platinum: { metal: "platinum", ...simulatePrice(30000, 0.004) },
  });
}
