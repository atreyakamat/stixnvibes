"use client";

import { useEffect, useState, type ReactNode } from "react";
import { site } from "@/content/site";
import type { PopUp } from "@/content/popups";

const fmt = new Intl.DateTimeFormat("en-IN", { weekday: "short", day: "numeric", month: "short" });

type ShopStall = { id: string; date: string; name: string; venue: string; college: string | null };

/** Stalls from the shop (admin → Stalls), the one place stall dates are entered. */
async function loadShopStalls(signal: AbortSignal): Promise<PopUp[] | null> {
  const res = await fetch(`${site.shop}/api/stalls`, { signal });
  if (!res.ok) return null;
  const body = (await res.json()) as { stalls?: ShopStall[] };
  if (!Array.isArray(body.stalls)) return null;
  return body.stalls.map((s) => ({ date: s.date, name: s.name, place: [s.venue, s.college].filter(Boolean).join(", "), note: undefined }));
}

/**
 * Upcoming pop-ups. Shows the list built into the page first, then swaps in
 * the shop's live list, so a stall added in shop admin appears without a
 * redeploy. If the shop can't be reached, the built-in list stays.
 */
export function LiveStalls({ initial, empty }: { initial: PopUp[]; empty: ReactNode }) {
  const [list, setList] = useState(initial);

  useEffect(() => {
    const ctrl = new AbortController();
    const today = new Date().toISOString().slice(0, 10);
    loadShopStalls(ctrl.signal)
      .then((live) => {
        if (live) setList(live.filter((p) => p.date >= today).sort((a, b) => a.date.localeCompare(b.date)));
      })
      .catch(() => {});
    return () => ctrl.abort();
  }, []);

  if (!list.length) return <>{empty}</>;
  return (
    <ul className="divide-y divide-line border-y border-line">
      {list.map((p) => (
        <li key={p.date + p.name} className="grid grid-cols-[7rem_1fr] gap-4 py-5 md:grid-cols-[9rem_1fr]">
          <time dateTime={p.date} className="display text-3xl text-lemon md:text-4xl">
            {fmt.format(new Date(p.date))}
          </time>
          <div>
            <p className="text-xl font-semibold">{p.name}</p>
            {p.place && <p className="text-paper/70">{p.place}</p>}
            {p.note && <p className="mt-1 text-sm text-mute">{p.note}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}
