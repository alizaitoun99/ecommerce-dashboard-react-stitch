import { Bell, CalendarDays, Menu, Search } from "lucide-react";

export default function DashboardTopbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-[#d8d0c8]/70 bg-[#faf5ee]/90 px-4 py-4 backdrop-blur md:px-6 lg:ml-[260px] lg:px-8">
      <div className="mx-auto flex max-w-[1440px] items-center gap-4">
        <button className="flex size-10 items-center justify-center rounded-lg border border-[#d8d0c8] bg-white text-[#3a302a] lg:hidden">
          <Menu size={18} />
        </button>

        <label className="flex h-11 min-w-0 flex-1 items-center gap-3 rounded-lg border border-[#d8d0c8] bg-white px-4 text-[#605850] shadow-[0_2px_16px_rgba(58,48,42,0.04)]">
          <Search size={18} />
          <input
            className="min-w-0 flex-1 bg-transparent font-[Manrope] text-sm text-[#3a302a] outline-none placeholder:text-[#9a9088]"
            placeholder="Search orders, products, or customers"
            type="search"
          />
        </label>

        <button className="hidden h-11 items-center gap-2 rounded-lg border border-[#d8d0c8] bg-white px-4 font-[Manrope] text-sm font-semibold text-[#3a302a] shadow-[0_2px_16px_rgba(58,48,42,0.04)] sm:flex">
          <CalendarDays size={17} />
          Jun 2026
        </button>

        <button className="flex size-11 items-center justify-center rounded-lg border border-[#d8d0c8] bg-white text-[#3a302a] shadow-[0_2px_16px_rgba(58,48,42,0.04)]">
          <Bell size={18} />
        </button>
      </div>
    </header>
  );
}
