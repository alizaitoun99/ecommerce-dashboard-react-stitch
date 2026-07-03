import {
  BarChart3,
  Boxes,
  ClipboardList,
  CreditCard,
  LayoutDashboard,
  PackageCheck,
  Settings,
  ShoppingBag,
  Users,
} from "lucide-react";

export const navigationItems = [
  { label: "Overview", icon: LayoutDashboard, active: true },
  { label: "Orders", icon: ClipboardList },
  { label: "Inventory", icon: Boxes },
  { label: "Customers", icon: Users },
  { label: "Analytics", icon: BarChart3 },
  { label: "Settings", icon: Settings },
];

export const dashboardMetrics = [
  {
    label: "Revenue",
    value: "$128.4K",
    change: "+12.8%",
    trend: "up",
    detail: "vs. last month",
    icon: CreditCard,
  },
  {
    label: "Orders",
    value: "2,418",
    change: "+8.2%",
    trend: "up",
    detail: "428 awaiting fulfillment",
    icon: ShoppingBag,
  },
  {
    label: "Inventory",
    value: "18,240",
    change: "-3.1%",
    trend: "down",
    detail: "94 low-stock SKUs",
    icon: PackageCheck,
  },
  {
    label: "Customers",
    value: "34.7K",
    change: "+5.4%",
    trend: "up",
    detail: "1,204 new this week",
    icon: Users,
  },
];

export const revenueData = [
  { month: "Jan", revenue: 72000, orders: 1460 },
  { month: "Feb", revenue: 84000, orders: 1690 },
  { month: "Mar", revenue: 78000, orders: 1580 },
  { month: "Apr", revenue: 93000, orders: 1840 },
  { month: "May", revenue: 108000, orders: 2090 },
  { month: "Jun", revenue: 128400, orders: 2418 },
];

export const categoryData = [
  { name: "Home", value: 38 },
  { name: "Beauty", value: 27 },
  { name: "Apparel", value: 21 },
  { name: "Tech", value: 14 },
];

export const recentOrders = [
  {
    id: "#ORD-1048",
    customer: "Maya Chen",
    product: "Linen ceramic bundle",
    status: "Paid",
    total: "$428.00",
    time: "12 min ago",
  },
  {
    id: "#ORD-1047",
    customer: "Noah Patel",
    product: "Signature skincare set",
    status: "Packing",
    total: "$214.50",
    time: "24 min ago",
  },
  {
    id: "#ORD-1046",
    customer: "Ava Brooks",
    product: "Walnut desk organizer",
    status: "Review",
    total: "$86.20",
    time: "41 min ago",
  },
  {
    id: "#ORD-1045",
    customer: "Omar Saleh",
    product: "Cotton travel tote",
    status: "Shipped",
    total: "$129.00",
    time: "1 hr ago",
  },
];

export const inventoryAlerts = [
  { item: "Matte clay vase", sku: "SKU-8841", remaining: 12, demand: "High" },
  { item: "Amber bath oil", sku: "SKU-4290", remaining: 18, demand: "High" },
  { item: "Oak tray set", sku: "SKU-3194", remaining: 24, demand: "Medium" },
];

export const customerSegments = [
  { label: "Returning", value: "62%", tone: "primary" },
  { label: "First-time", value: "28%", tone: "secondary" },
  { label: "At risk", value: "10%", tone: "tertiary" },
];
