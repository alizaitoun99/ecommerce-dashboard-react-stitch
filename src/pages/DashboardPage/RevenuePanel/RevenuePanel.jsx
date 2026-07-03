import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export default function RevenuePanel({ data }) {
  return (
    <section className="rounded-lg border border-[#d8d0c8]/70 bg-white p-6 shadow-[0_2px_16px_rgba(58,48,42,0.04)] lg:col-span-8">
      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <p className="font-[Manrope] text-xs font-semibold uppercase leading-4 tracking-[0.06em] text-[#78706a]">
            Performance
          </p>
          <h2 className="mt-2 font-[EB_Garamond] text-[32px] leading-9 text-[#3a302a]">
            Revenue momentum
          </h2>
        </div>
        <div className="rounded-lg bg-[#f6f0e8] px-4 py-3 text-right">
          <p className="font-[Manrope] text-xs text-[#78706a]">Avg. order value</p>
          <p className="font-[Manrope] text-lg font-semibold text-[#3a302a]">
            $53.10
          </p>
        </div>
      </div>

      <div className="h-[310px] min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ left: 0, right: 4, top: 8, bottom: 0 }}>
            <defs>
              <linearGradient id="revenueFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="5%" stopColor="#c2652a" stopOpacity={0.32} />
                <stop offset="95%" stopColor="#c2652a" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#ece6dc" strokeDasharray="3 3" vertical={false} />
            <XAxis
              axisLine={false}
              dataKey="month"
              tick={{ fill: "#78706a", fontSize: 12 }}
              tickLine={false}
            />
            <YAxis
              axisLine={false}
              tick={{ fill: "#78706a", fontSize: 12 }}
              tickFormatter={(value) => `$${value / 1000}k`}
              tickLine={false}
              width={52}
            />
            <Tooltip
              contentStyle={{
                background: "#ffffff",
                border: "1px solid #d8d0c8",
                borderRadius: 8,
                boxShadow: "0 2px 16px rgba(58,48,42,0.08)",
                color: "#3a302a",
              }}
              formatter={(value) => [`$${value.toLocaleString()}`, "Revenue"]}
              labelStyle={{ color: "#605850" }}
            />
            <Area
              dataKey="revenue"
              fill="url(#revenueFill)"
              stroke="#c2652a"
              strokeWidth={2}
              type="monotone"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
