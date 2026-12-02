import { Users, User, Store, Package } from 'lucide-react'

const stats = [
    { id: 1, title: "Total Users", value: "1,284", sub: "+48 this week", icon: Users, color: "text-[#8D5CFF]", bg: "bg-[#241840]" },
    { id: 2, title: "Individuals", value: "1,102", sub: "85% of users", icon: User, color: "text-[#A78BFA]", bg: "bg-[#1E1638]" },
    { id: 3, title: "Shopkeepers", value: "182", sub: "14 awaiting approval", icon: Store, color: "text-[#C4B5FD]", bg: "bg-[#241840]" },
    { id: 4, title: "Products Registered", value: "5,930", sub: "Across all accounts", icon: Package, color: "text-[#8D5CFF]", bg: "bg-[#1E1638]" },
]

const recentUsers = [
    { id: 1, name: "Rahul Sharma", email: "rahul@mail.com", role: "Individual", joined: "29 Nov 2026" },
    { id: 2, name: "Sunil Traders", email: "sunil@shop.in", role: "Shopkeeper", joined: "28 Nov 2026" },
    { id: 3, name: "Priya Mehta", email: "priya@mail.com", role: "Individual", joined: "28 Nov 2026" },
    { id: 4, name: "City Electronics", email: "city@elec.in", role: "Shopkeeper", joined: "27 Nov 2026" },
]

const roleStyle = {
    Individual: "bg-[#1E1638] text-[#A78BFA] border-[#3B2C6B]",
    Shopkeeper: "bg-[#2E2010] text-[#F5A524] border-[#5A3E12]",
}

const AdminDashboard = () => {
    return (
        <div className='max-w-350 mx-auto flex flex-col gap-6'>
            <div>
                <h1 className='text-white text-2xl font-semibold'>Admin Overview</h1>
                <p className='text-zinc-400 text-sm'>Platform users, shops and activity</p>
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4'>
                {stats.map((item) => {
                    const Icon = item.icon
                    return (
                        <div key={item.id} className='bg-[#0D0A18] border border-[#241D3D] rounded-xl p-4 flex items-center gap-4'>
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
                <div className='bg-[#0D0A18] border border-[#241D3D] rounded-xl overflow-hidden'>
                    <div className='px-5 py-4 border-b border-[#241D3D] flex justify-between items-center'>
                        <h2 className='text-white font-semibold'>Recent Signups</h2>
                        <button className='text-zinc-300 text-sm border border-[#241D3D] rounded-lg px-3 py-1.5 hover:text-[#A78BFA] cursor-pointer'>View all</button>
                    </div>
                    <div className='overflow-x-auto'>
                        <table className='w-full text-sm text-left'>
                            <thead className='text-zinc-500 text-xs uppercase bg-[#120E1F]'>
                                <tr>
                                    <th className='px-5 py-3'>Name</th>
                                    <th className='px-5 py-3'>Email</th>
                                    <th className='px-5 py-3'>Role</th>
                                    <th className='px-5 py-3'>Joined</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentUsers.map((user) => (
                                    <tr key={user.id} className='border-t border-[#241D3D] text-zinc-200'>
                                        <td className='px-5 py-3'>{user.name}</td>
                                        <td className='px-5 py-3 text-zinc-400'>{user.email}</td>
                                        <td className='px-5 py-3'>
                                            <span className={`text-xs px-2.5 py-1 rounded-full border ${roleStyle[user.role]}`}>{user.role}</span>
                                        </td>
                                        <td className='px-5 py-3 text-zinc-400'>{user.joined}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className='bg-[#0D0A18] border border-[#241D3D] rounded-xl p-5'>
                    <h2 className='text-white font-semibold mb-4'>System Status</h2>
                    <div className='flex flex-col gap-3'>
                        <div className='flex justify-between items-center bg-[#120E1F] border border-[#241D3D] rounded-lg px-4 py-3'>
                            <p className='text-zinc-200 text-sm'>Login service</p>
                            <span className='text-emerald-400 text-sm'>Operational</span>
                        </div>
                        <div className='flex justify-between items-center bg-[#120E1F] border border-[#241D3D] rounded-lg px-4 py-3'>
                            <p className='text-zinc-200 text-sm'>Shopkeeper approvals</p>
                            <span className='text-[#F5A524] text-sm'>14 pending</span>
                        </div>
                        <div className='flex justify-between items-center bg-[#120E1F] border border-[#241D3D] rounded-lg px-4 py-3'>
                            <p className='text-zinc-200 text-sm'>Storage used</p>
                            <span className='text-zinc-300 text-sm'>62%</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AdminDashboard