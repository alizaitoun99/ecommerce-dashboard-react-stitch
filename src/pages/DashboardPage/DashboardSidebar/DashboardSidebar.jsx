import { ShoppingBasket } from "lucide-react";

export default function DashboardSidebar({ items }) {
  return (
    <aside className="fixed inset-y-0 left-0 z-20 hidden w-[260px] border-r border-[#d8d0c8]/70 bg-[#3a302a] px-4 py-6 text-[#faf5ee] lg:flex lg:flex-col">
      <div className="mb-10 flex items-center gap-3 px-2">
        <div className="flex size-10 items-center justify-center rounded-lg bg-[#c2652a] text-white shadow-[0_2px_16px_rgba(58,48,42,0.12)]">
          <ShoppingBasket size={20} />
        </div>
        <div>
          <p className="font-[Manrope] text-[11px] font-semibold uppercase leading-4 tracking-[0.08em] text-[#cec6be]">
            Sahara
          </p>
          <h1 className="font-[EB_Garamond] text-[24px] leading-7 text-white">
            Commerce
          </h1>
        </div>
      </div>

      <nav className="space-y-1">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.label}
              className={`group flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left font-[Manrope] text-sm transition ${
                item.active
                  ? "bg-[#faf5ee] text-[#3a302a]"
                  : "text-[#d8d0c8] hover:bg-white/8 hover:text-white"
              }`}
            >
              <Icon
                size={18}
                className={item.active ? "text-[#c2652a]" : "text-[#cec6be]"}
              />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto rounded-lg border border-[#d8d0c8]/20 bg-white/6 p-4">
        <p className="font-[Manrope] text-xs font-semibold uppercase leading-4 tracking-[0.06em] text-[#cec6be]">
          Fulfillment rate
        </p>
        <p className="mt-2 font-[EB_Garamond] text-[34px] leading-9 text-white">
          96.8%
        </p>
        <div className="mt-4 h-2 rounded-full bg-white/15">
          <div className="h-2 w-[82%] rounded-full bg-[#f0a878]" />
        </div>
      </div>
    </aside>
  );
}
