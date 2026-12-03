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
      <table className="w-full text-left font-mono text-sm">
        <thead>
          <tr className="label border-b border-line-strong text-mute">
            <th className="py-2 font-medium">Size</th>
            <th className="py-2 font-medium">Chest (cm)</th>
            <th className="py-2 font-medium">Height (m)</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((r) => (
            <tr key={r.size}>
              <td className="py-3 font-semibold">{r.size}</td>
              <td className="py-3 tabular-nums text-fg/75">{r.chest}</td>
              <td className="py-3 tabular-nums text-fg/75">{r.height}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-4 text-xs leading-relaxed text-mute">
        This is a general guide. Fit varies a little by style. Between sizes? Size up for a relaxed look, or{" "}
        <a className="text-fg underline underline-offset-2" href={whatsappLink("Hi Vintie, can you help me pick a size? My height is … and I usually wear …")} target="_blank" rel="noreferrer">
          send us your height and usual size
        </a>{" "}
        and we will confirm before you pay.
      </p>
    </div>
  );
}
