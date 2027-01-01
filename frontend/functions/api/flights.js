// Cloudflare Pages Function: GET /api/flights
// Live flight search through the Amadeus Self-Service API (free test tier).
// Set AMADEUS_CLIENT_ID and AMADEUS_CLIENT_SECRET as Pages environment variables.
// Optional: AMADEUS_ENV=production to use api.amadeus.com instead of the test host.
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

const CABIN = { Economy: "ECONOMY", "Premium Economy": "PREMIUM_ECONOMY", Business: "BUSINESS", First: "FIRST" };
const hm = (iso) => iso.slice(11, 16);
const mins = (d) => { const m = /PT(?:(\d+)H)?(?:(\d+)M)?/.exec(d) || []; return (+m[1] || 0) * 60 + (+m[2] || 0); };

export async function onRequestGet({ request, env }) {
  const q = new URL(request.url).searchParams;
  const from = q.get("from"), to = q.get("to"), date = q.get("date");
  if (!from || !to || !date) return json({ error: "from, to and date are required" }, 400);
  if (!env.AMADEUS_CLIENT_ID || !env.AMADEUS_CLIENT_SECRET) return json({ error: "not_configured" }, 501);

  const base = env.AMADEUS_ENV === "production" ? "https://api.amadeus.com" : "https://test.api.amadeus.com";
  const tokRes = await fetch(`${base}/v1/security/oauth2/token`, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "client_credentials", client_id: env.AMADEUS_CLIENT_ID, client_secret: env.AMADEUS_CLIENT_SECRET }),
  });
  if (!tokRes.ok) return json({ error: "auth_failed" }, 502);
  const { access_token } = await tokRes.json();

  const params = new URLSearchParams({
    originLocationCode: from, destinationLocationCode: to, departureDate: date,
    adults: q.get("pax") || "1", travelClass: CABIN[q.get("cls")] || "ECONOMY", currencyCode: "BDT", max: "25",
  });
  if (q.get("ret")) params.set("returnDate", q.get("ret"));
  const res = await fetch(`${base}/v2/shopping/flight-offers?${params}`, { headers: { authorization: `Bearer ${access_token}` } });
  if (!res.ok) return json({ error: "search_failed", status: res.status }, 502);
  const data = await res.json();
  const carriers = data.dictionaries?.carriers || {};

  const flights = (data.data || []).map((o, i) => {
    const it = o.itineraries[0], segs = it.segments, first = segs[0], last = segs[segs.length - 1];
    const code = first.carrierCode;
    return {
      id: o.id || String(i), airline: carriers[code] || code, code, no: `${code}${first.number}`,
      dep: hm(first.departure.at), arr: hm(last.arrival.at), date: first.departure.at.slice(0, 10),
      depMin: +hm(first.departure.at).slice(0, 2) * 60 + +hm(first.departure.at).slice(3),
      durMin: mins(it.duration), stops: segs.length - 1,
      price: Math.round(parseFloat(o.price.grandTotal)), currency: o.price.currency,
      from: first.departure.iataCode, to: last.arrival.iataCode,
    };
  });
  return json({ source: "amadeus", flights });
}
