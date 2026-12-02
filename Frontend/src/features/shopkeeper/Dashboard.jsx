import { IndianRupee, ShoppingBag, Boxes, AlertTriangle } from 'lucide-react'

const stats = [
    { id: 1, title: "Today's Sales", value: "₹ 42,300", sub: "+12% from yesterday", icon: IndianRupee, color: "text-[#F5A524]", bg: "bg-[#2E2010]" },
    { id: 2, title: "Orders Today", value: "38", sub: "6 pending", icon: ShoppingBag, color: "text-[#FBBF4A]", bg: "bg-[#2A1F0C]" },
    { id: 3, title: "Products In Stock", value: "214", sub: "Across 12 categories", icon: Boxes, color: "text-[#E8A33D]", bg: "bg-[#2E2010]" },
    { id: 4, title: "Low Stock", value: "7", sub: "Need restocking", icon: AlertTriangle, color: "text-red-400", bg: "bg-[#3A1414]" },
]

const recentOrders = [
    { id: "#ORD-1042", customer: "Rahul Sharma", item: "Samsung 43\" TV", amount: "₹ 28,990", status: "Delivered" },
    { id: "#ORD-1041", customer: "Priya Mehta", item: "Wireless Earbuds", amount: "₹ 2,499", status: "Pending" },
    { id: "#ORD-1040", customer: "Amit Verma", item: "Mixer Grinder", amount: "₹ 3,150", status: "Delivered" },
    { id: "#ORD-1039", customer: "Neha Gupta", item: "Smart Watch", amount: "₹ 4,799", status: "Cancelled" },
]

const lowStock = [
    { name: "Wireless Earbuds", left: 3 },
    { name: "HDMI Cable 2m", left: 5 },
    { name: "Mixer Grinder", left: 2 },
]

const statusStyle = {
    Delivered: "bg-emerald-950 text-emerald-400 border-emerald-800",
    Pending: "bg-[#2E2010] text-[#F5A524] border-[#5A3E12]",
    Cancelled: "bg-red-950 text-red-400 border-red-900",
}

const ShopkeeperDashboard = () => {
    return (
        <div className='max-w-350 mx-auto flex flex-col gap-6'>
            <div>
                <h1 className='text-white text-2xl font-semibold'>Shop Overview</h1>
                <p className='text-zinc-400 text-sm'>Sales, orders and stock at a glance</p>
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4'>
                {stats.map((item) => {
                    const Icon = item.icon
                    return (
                        <div key={item.id} className='bg-[#15110A] border border-[#2A2116] rounded-xl p-4 flex items-center gap-4'>
                            <div className={`${item.bg} p-3 rounded-lg`}>
                                <Icon size={24} className={item.color} />
                            </div>
                            <div className='min-w-0'>
                                <p className='text-zinc-400 text-sm'>{item.title}</p>
                                <h2 className='text-white text-xl font-semibold'>{item.value}</h2>
                                <p className='text-xs text-zinc-500'>{item.sub}</p>
                            </div>
                        </div>
                    )
                })}
            </div>

            <div className='grid grid-cols-1 xl:grid-cols-[1fr_340px] gap-4'>
                <div className='bg-[#15110A] border border-[#2A2116] rounded-xl overflow-hidden'>
                    <div className='px-5 py-4 border-b border-[#2A2116] flex justify-between items-center'>
                        <h2 className='text-white font-semibold'>Recent Orders</h2>
                        <button className='text-zinc-300 text-sm border border-[#2A2116] rounded-lg px-3 py-1.5 hover:text-[#F5A524] cursor-pointer'>View all</button>
                    </div>
                    <div className='overflow-x-auto'>
                        <table className='w-full text-sm text-left'>
                            <thead className='text-zinc-500 text-xs uppercase bg-[#110D07]'>
                                <tr>
                                    <th className='px-5 py-3'>Order</th>
                                    <th className='px-5 py-3'>Customer</th>
                                    <th className='px-5 py-3'>Item</th>
                                    <th className='px-5 py-3'>Amount</th>
                                    <th className='px-5 py-3'>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentOrders.map((order) => (
                                    <tr key={order.id} className='border-t border-[#2A2116] text-zinc-200'>
                                        <td className='px-5 py-3 text-[#F5A524]'>{order.id}</td>
                                        <td className='px-5 py-3'>{order.customer}</td>
                                        <td className='px-5 py-3 text-zinc-400'>{order.item}</td>
                                        <td className='px-5 py-3'>{order.amount}</td>
                                        <td className='px-5 py-3'>
                                            <span className={`text-xs px-2.5 py-1 rounded-full border ${statusStyle[order.status]}`}>{order.status}</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className='bg-[#15110A] border border-[#2A2116] rounded-xl p-5'>
                    <h2 className='text-white font-semibold mb-4'>Low Stock Alerts</h2>
                    <div className='flex flex-col gap-3'>
                        {lowStock.map((item) => (
                            <div key={item.name} className='flex justify-between items-center bg-[#110D07] border border-[#2A2116] rounded-lg px-4 py-3'>
                                <p className='text-zinc-200 text-sm'>{item.name}</p>
                                <span className='text-red-400 text-sm font-medium'>{item.left} left</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ShopkeeperDashboard