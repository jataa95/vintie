"use client";

import { useSyncExternalStore } from "react";
import { formatHour, site } from "@/lib/site";

function subscribe(cb: () => void) {
  const id = window.setInterval(cb, 30_000);
  return () => window.clearInterval(id);
}

/** Minutes since the start of the week in Lagos time (UTC+1), bucketed per minute. */
function lagosMinuteOfWeek() {
  const now = new Date(Date.now() + 60 * 60 * 1000);
  return now.getUTCDay() * 1440 + now.getUTCHours() * 60 + now.getUTCMinutes();
}

export function useLagosClock() {
  return useSyncExternalStore(subscribe, lagosMinuteOfWeek, () => null);
}

export function storeState(mow: number) {
  const day = Math.floor(mow / 1440);
  const minutes = mow % 1440;
  const today = site.hours[day];
  const isOpen = minutes >= today.open * 60 && minutes < today.close * 60;
  if (isOpen) {
    return { day, isOpen, label: `Open now · until ${formatHour(today.close)}` };
  }
  if (minutes < today.open * 60) {
    return { day, isOpen, label: `Closed · opens ${formatHour(today.open)} today` };
  }
  const next = site.hours[(day + 1) % 7];
  return { day, isOpen, label: `Closed · opens ${formatHour(next.open)} ${next.day === "Sunday" ? "Sunday" : "tomorrow"}` };
}

export function StoreStatus({ className = "" }: { className?: string }) {
  const mow = useLagosClock();
  if (mow === null) {
    return (
      <span className={`inline-flex items-center gap-2 ${className}`}>
        <span className="size-2 rounded-full bg-current opacity-40" />
        Open daily in Yaba
      </span>
    );
  }
  const s = storeState(mow);
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span className="relative flex size-2">
        {s.isOpen && <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500 opacity-60" />}
        <span className={`relative size-2 rounded-full ${s.isOpen ? "bg-emerald-500" : "bg-red"}`} />
      </span>
      {s.label}
    </span>
  );
}

export function HoursTable() {
  const mow = useLagosClock();
  const today = mow === null ? -1 : Math.floor(mow / 1440);
  // Show Monday first.
  const order = [1, 2, 3, 4, 5, 6, 0];
  return (
    <dl className="divide-y divide-white/10 text-sm">
      {order.map((d) => {
        const h = site.hours[d];
        const isToday = d === today;
        return (
          <div key={h.day} className={`flex justify-between py-2.5 ${isToday ? "text-white" : "text-white/60"}`}>
            <dt className="flex items-center gap-2">
              {h.day}
              {isToday && <span className="eyebrow rounded-full bg-red px-2 py-0.5 text-[0.6rem] text-white">Today</span>}
            </dt>
            <dd className="tabular-nums">
              {formatHour(h.open)} – {formatHour(h.close)}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
