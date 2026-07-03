const statusStyles = {
  Paid: "bg-[#fbe8d8] text-[#8a4518]",
  Packing: "bg-[#eae2da] text-[#504840]",
  Review: "bg-[#fce0e0] text-[#8c3c3c]",
  Shipped: "bg-[#f0a878]/25 text-[#6e3030]",
};

export default function OrdersTable({ orders }) {
  return (
    <section className="min-w-0 rounded-lg border border-[#d8d0c8]/70 bg-white p-6 shadow-[0_2px_16px_rgba(58,48,42,0.04)] xl:col-span-7">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="font-[Manrope] text-xs font-semibold uppercase leading-4 tracking-[0.06em] text-[#78706a]">
            Live orders
          </p>
          <h2 className="mt-2 font-[EB_Garamond] text-[30px] leading-8 text-[#3a302a]">
            Recent activity
          </h2>
        </div>
        <button className="rounded-lg border border-[#d8d0c8] bg-white px-4 py-2 font-[Manrope] text-sm font-semibold text-[#3a302a]">
          View all
        </button>
      </div>

      <div className="max-w-full overflow-x-auto">
        <table className="w-full min-w-[680px] border-separate border-spacing-0">
          <thead>
            <tr className="bg-[#f6f0e8] text-left">
              {["Order", "Customer", "Product", "Status", "Total", "Time"].map(
                (heading) => (
                  <th
                    key={heading}
                    className="border-y border-[#d8d0c8]/70 px-3 py-3 first:rounded-l-lg first:border-l last:rounded-r-lg last:border-r"
                  >
                    <span className="font-[Manrope] text-[11px] font-semibold uppercase leading-4 tracking-[0.06em] text-[#78706a]">
                      {heading}
                    </span>
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="group">
                <td className="border-b border-[#ece6dc] px-3 py-4 font-[Manrope] text-sm font-semibold text-[#3a302a]">
                  {order.id}
                </td>
                <td className="border-b border-[#ece6dc] px-3 py-4 font-[Manrope] text-sm text-[#3a302a]">
                  {order.customer}
                </td>
                <td className="border-b border-[#ece6dc] px-3 py-4 font-[Manrope] text-sm text-[#605850]">
                  {order.product}
                </td>
                <td className="border-b border-[#ece6dc] px-3 py-4">
                  <span
                    className={`rounded-full px-2.5 py-1 font-[Manrope] text-xs font-semibold ${statusStyles[order.status]}`}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="border-b border-[#ece6dc] px-3 py-4 font-[Manrope] text-sm font-semibold text-[#3a302a]">
                  {order.total}
                </td>
                <td className="border-b border-[#ece6dc] px-3 py-4 font-[Manrope] text-sm text-[#78706a]">
                  {order.time}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
