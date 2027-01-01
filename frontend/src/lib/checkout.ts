import type { Booking } from "./auth";

export type CheckoutItem = { type: Booking["type"]; title: string; detail: string; date: string; amount: number; pax: number; image?: string };
export const startCheckout = (item: CheckoutItem) => sessionStorage.setItem("rf_item", JSON.stringify(item));
export const readCheckout = (): CheckoutItem | null => {
  try {
    const i = sessionStorage.getItem("rf_item"); if (i) return JSON.parse(i);
    const f = sessionStorage.getItem("rf_flight");
    if (f) {
      const x = JSON.parse(f);
      return { type: "Flight", title: `${x.from} → ${x.to}`, detail: `${x.airline} ${x.no} · ${x.dep}–${x.arr} · ${x.pax} traveller${x.pax > 1 ? "s" : ""} · ${x.cls}`, date: x.date, amount: x.price, pax: x.pax };
    }
  } catch { /* ignore */ }
  return null;
};
export const clearCheckout = () => { sessionStorage.removeItem("rf_item"); sessionStorage.removeItem("rf_flight"); };
