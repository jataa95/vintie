import { whatsappLink } from "@/lib/site";

const rows = [
  { size: "M", chest: "96–101", height: "1.65–1.75" },
  { size: "L", chest: "102–107", height: "1.72–1.82" },
  { size: "XL", chest: "108–114", height: "1.78–1.88" },
  { size: "2XL", chest: "115–122", height: "1.82–1.92" },
];

export function SizeGuideTable() {
  return (
    <div>
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-ink">
            <th className="py-2 font-semibold">Size</th>
            <th className="py-2 font-semibold">Chest (cm)</th>
            <th className="py-2 font-semibold">Height (m)</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((r) => (
            <tr key={r.size}>
              <td className="py-2.5 font-semibold">{r.size}</td>
              <td className="py-2.5 tabular-nums text-mute">{r.chest}</td>
              <td className="py-2.5 tabular-nums text-mute">{r.height}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-4 text-xs text-mute">
        This is a general guide. Fit varies a little by style. Between sizes? Size up for a relaxed look, or{" "}
        <a className="underline" href={whatsappLink("Hi Vintie, can you help me pick a size? My height is … and I usually wear …")} target="_blank" rel="noreferrer">
          send us your height and usual size
        </a>{" "}
        and we will confirm before you pay.
      </p>
    </div>
  );
}
