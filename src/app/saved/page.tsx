import type { Metadata } from "next";
import { SavedGrid } from "./saved-grid";

export const metadata: Metadata = {
  title: "Saved items",
  robots: { index: false },
};

export default function SavedPage() {
  return (
    <div className="mx-auto max-w-[1600px] px-4 pb-24 pt-14 sm:px-6 lg:px-10">
      <p className="label text-mute">Vintie / Shortlist</p>
      <h1 className="display mt-5 text-[18vw] sm:text-8xl lg:text-9xl">
        Saved<span className="text-red">.</span>
      </h1>
      <SavedGrid />
    </div>
  );
}
