import { AlertTriangle, ArrowUpRight } from "lucide-react";

export default function OperationsPanel({ alerts, segments }) {
  return (
    <section className="grid gap-4 xl:col-span-5">
      <article className="rounded-lg border border-[#d8d0c8]/70 bg-[#3a302a] p-6 text-[#faf5ee] shadow-[0_2px_16px_rgba(58,48,42,0.04)]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-[Manrope] text-xs font-semibold uppercase leading-4 tracking-[0.06em] text-[#cec6be]">
              Customer quality
            </p>
            <h2 className="mt-2 font-[EB_Garamond] text-[30px] leading-8 text-white">
              Segment health
            </h2>
          </div>
          <ArrowUpRight className="text-[#f0a878]" size={22} />
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3">
          {segments.map((segment) => (
            <div key={segment.label} className="rounded-lg bg-white/8 p-3">
              <p className="font-[EB_Garamond] text-[27px] leading-8 text-white">
                {segment.value}
              </p>
              <p className="mt-1 font-[Manrope] text-xs text-[#d8d0c8]">
                {segment.label}
              </p>
            </div>
          ))}
        </div>
      </article>

      <article className="rounded-lg border border-[#d8d0c8]/70 bg-white p-6 shadow-[0_2px_16px_rgba(58,48,42,0.04)]">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-lg bg-[#fce0e0] text-[#8c3c3c]">
            <AlertTriangle size={19} />
          </div>
          <div>
            <p className="font-[Manrope] text-xs font-semibold uppercase leading-4 tracking-[0.06em] text-[#78706a]">
              Inventory watch
            </p>
            <h2 className="font-[EB_Garamond] text-[28px] leading-8 text-[#3a302a]">
              Reorder queue
            </h2>
          </div>
        </div>

        <div className="space-y-3">
          {alerts.map((alert) => (
            <div
              key={alert.sku}
              className="flex items-center justify-between gap-4 rounded-lg bg-[#f6f0e8] px-4 py-3"
            >
              <div>
                <p className="font-[Manrope] text-sm font-semibold text-[#3a302a]">
                  {alert.item}
                </p>
                <p className="font-[Manrope] text-xs text-[#78706a]">{alert.sku}</p>
              </div>
              <div className="text-right">
                <p className="font-[Manrope] text-sm font-semibold text-[#8c3c3c]">
                  {alert.remaining} left
                </p>
                <p className="font-[Manrope] text-xs text-[#78706a]">
                  {alert.demand} demand
                </p>
              </div>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}
