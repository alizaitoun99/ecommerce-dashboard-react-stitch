import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

const segmentColors = ["#c2652a", "#8c3c3c", "#e08850", "#78706a"];

export default function CategoryPanel({ data }) {
  return (
    <section className="rounded-lg border border-[#d8d0c8]/70 bg-[#f6f0e8] p-6 shadow-[0_2px_16px_rgba(58,48,42,0.04)] lg:col-span-4">
      <p className="font-[Manrope] text-xs font-semibold uppercase leading-4 tracking-[0.06em] text-[#78706a]">
        Categories
      </p>
      <h2 className="mt-2 font-[EB_Garamond] text-[32px] leading-9 text-[#3a302a]">
        Sales mix
      </h2>

      <div className="mt-5 h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              cx="50%"
              cy="50%"
              data={data}
              dataKey="value"
              innerRadius={62}
              outerRadius={92}
              paddingAngle={3}
            >
              {data.map((entry, index) => (
                <Cell key={entry.name} fill={segmentColors[index]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                background: "#ffffff",
                border: "1px solid #d8d0c8",
                borderRadius: 8,
                color: "#3a302a",
              }}
              formatter={(value) => [`${value}%`, "Share"]}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 space-y-3">
        {data.map((item, index) => (
          <div key={item.name} className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span
                className="size-2.5 rounded-full"
                style={{ backgroundColor: segmentColors[index] }}
              />
              <span className="font-[Manrope] text-sm text-[#605850]">
                {item.name}
              </span>
            </div>
            <span className="font-[Manrope] text-sm font-semibold text-[#3a302a]">
              {item.value}%
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
