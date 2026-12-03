import type { Metadata } from "next";
import { SavedGrid } from "./saved-grid";

export const metadata: Metadata = {
  title: "Saved items",
  robots: { index: false },
};

export default function SavedPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 pb-24 pt-12 sm:px-6">
      <p className="eyebrow text-red">Shortlist</p>
      <h1 className="display mt-3 text-7xl sm:text-8xl">Saved</h1>
      <SavedGrid />
    </div>
  );
}
