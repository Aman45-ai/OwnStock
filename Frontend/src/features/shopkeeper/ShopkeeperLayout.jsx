import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useContext, useState } from 'react'
import { LayoutDashboard, Boxes, ReceiptText, Users, LogOut, Menu, X } from 'lucide-react'
import logo from '../../assets/logo.png'
import { IndividualContext } from '../../context/IndividualContext'

const menuItems = [
    { name: "Dashboard", path: "/shopkeeper/dashboard", icon: LayoutDashboard },
    { name: "Inventory", path: "/shopkeeper/inventory", icon: Boxes },
    { name: "Sales", path: "/shopkeeper/sales", icon: ReceiptText },
    { name: "Customers", path: "/shopkeeper/customers", icon: Users },
]

const ShopkeeperLayout = () => {
    const navigate = useNavigate()
    const { setCurrentUser } = useContext(IndividualContext)
    const [isOpen, setIsOpen] = useState(false)

    const handleLogout = () => {
        setCurrentUser(null)
        localStorage.removeItem("currentUser")
        navigate('/login')
    }

    return (
        <div className='min-h-screen bg-[#0A0907] lg:grid lg:grid-cols-[230px_1fr]'>
            <button onClick={() => setIsOpen(true)} className='lg:hidden fixed top-4 left-4 z-40 text-white bg-[#15110A] p-2 rounded-lg cursor-pointer'>
                <Menu size={22} />
            </button>

            {isOpen && <div onClick={() => setIsOpen(false)} className='lg:hidden fixed inset-0 bg-black/60 z-40'></div>}

            <aside className={`fixed top-0 left-0 h-full w-60 bg-[#110D07] border-r border-[#2A2116] z-50 flex flex-col px-3 py-4 transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:static lg:translate-x-0`}>
                <div className='relative flex items-center justify-center py-4'>
                    <img src={logo} alt="" className='h-16 w-auto object-contain' />
                    <button onClick={() => setIsOpen(false)} className='lg:hidden absolute right-0 text-zinc-400 hover:text-white cursor-pointer'>
                        <X size={22} />
                    </button>
                </div>
                <p className='text-[11px] uppercase tracking-wider text-[#C78601] px-3 pb-2'>Shopkeeper Panel</p>

                <nav className='flex-1 flex flex-col gap-1'>
                    {menuItems.map((item) => {
                        const Icon = item.icon
                        return (
                            <NavLink key={item.path} to={item.path} onClick={() => setIsOpen(false)}
                                className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${isActive ? 'bg-[#2E2010] text-[#F5A524] border-l-4 border-[#F5A524]' : 'text-zinc-400 hover:text-white hover:bg-[#1A140B]'}`}>
                                <Icon size={20} />
                                <span className='text-sm'>{item.name}</span>
                            </NavLink>
                        )
                    })}
                </nav>

                <button onClick={handleLogout} className='flex items-center gap-3 px-3 py-2.5 rounded-lg text-zinc-400 hover:text-red-400 hover:bg-red-950/30 transition-all cursor-pointer'>
                    <LogOut size={20} />
                    <span className='text-sm'>Logout</span>
                </button>
            </aside>

            <main className='min-w-0 p-4 md:p-6'>
                <Outlet />
            </main>
        </div>
    )
}

export default ShopkeeperLayout