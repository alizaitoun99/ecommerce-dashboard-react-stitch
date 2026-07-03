import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export default function DashboardMetricGrid({ metrics }) {
  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => {
        const Icon = metric.icon;
        const isUp = metric.trend === "up";

        return (
          <article
            key={metric.label}
            className="rounded-lg border border-[#d8d0c8]/70 bg-white p-6 shadow-[0_2px_16px_rgba(58,48,42,0.04)]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-[Manrope] text-xs font-semibold uppercase leading-4 tracking-[0.06em] text-[#78706a]">
                  {metric.label}
                </p>
                <p className="mt-3 font-[EB_Garamond] text-[34px] leading-9 text-[#3a302a]">
                  {metric.value}
                </p>
              </div>
              <div className="flex size-11 items-center justify-center rounded-lg bg-[#fbe8d8] text-[#c2652a]">
                <Icon size={20} />
              </div>
            </div>
            <div className="mt-5 flex items-center gap-2">
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-[Manrope] text-xs font-semibold ${
                  isUp
                    ? "bg-[#fbe8d8] text-[#8a4518]"
                    : "bg-[#fce0e0] text-[#8c3c3c]"
                }`}
              >
                {isUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {metric.change}
              </span>
              <span className="font-[Manrope] text-sm text-[#605850]">
                {metric.detail}
              </span>
            </div>
          </article>
        );
      })}
    </section>
  );
}
