import React from 'react';
import {
    LayoutDashboard,
    Truck,
    MapPin,
    Wrench,
    Receipt,
    Users,
    BarChart3,
    Settings,
    Menu,
    X,
    LogOut
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { twMerge } from 'tailwind-merge';

const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: Truck, label: 'Vehicle Registry', path: '/vehicles' },
    { icon: MapPin, label: 'Trip Dispatcher', path: '/dispatch' },
    { icon: Wrench, label: 'Maintenance', path: '/maintenance' },
    { icon: Receipt, label: 'Expenses', path: '/expenses' },
    { icon: Users, label: 'Driver Safety', path: '/drivers' },
    { icon: BarChart3, label: 'Analytics', path: '/analytics' },
];

export function Sidebar() {
    const location = useLocation();
    const navigate = useNavigate();

    return (
        <aside className="w-64 min-h-screen bg-[var(--color-bg-sidebar)] border-r border-zinc-900 flex flex-col fixed left-0 top-0 z-40">
            <div className="p-6">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/20">
                        <Truck className="text-white w-6 h-6" />
                    </div>
                    <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
                        FleetFlow
                    </span>
                </div>
            </div>

            <nav className="flex-1 px-4 py-4 space-y-1">
                {menuItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={twMerge(
                                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group text-sm font-medium",
                                isActive
                                    ? "bg-purple-600/10 text-purple-400 border border-purple-500/20 shadow-[0_0_20px_rgba(139,92,246,0.1)]"
                                    : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900"
                            )}
                        >
                            <item.icon className={twMerge("w-5 h-5", isActive ? "text-purple-400" : "text-zinc-500 group-hover:text-zinc-300")} />
                            {item.label}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-zinc-900">
                <button
                    onClick={() => navigate('/login')}
                    className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-zinc-500 hover:text-zinc-300 w-full transition-colors"
                >
                    <LogOut className="w-5 h-5" />
                    Sign Out
                </button>
            </div>
        </aside>
    );
}

export function TopNavbar() {
    return (
        <header className="h-16 border-b border-zinc-900 bg-[var(--color-bg-dark)]/80 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-30 ml-64">
            <div className="flex items-center gap-4 bg-zinc-900/50 px-4 py-2 rounded-xl border border-zinc-800 w-96">
                <Menu className="w-4 h-4 text-zinc-500" />
                <input
                    type="text"
                    placeholder="Search for vehicles, trips, drivers..."
                    className="bg-transparent border-none outline-none text-sm text-zinc-300 w-full placeholder:text-zinc-600"
                />
            </div>

            <div className="flex items-center gap-4">
                <div className="flex flex-col items-end">
                    <span className="text-sm font-medium text-white">Alex Morgan</span>
                    <span className="text-xs text-zinc-500">Fleet Administrator</span>
                </div>
                <div className="w-10 h-10 rounded-full border border-purple-500/30 overflow-hidden shadow-lg shadow-purple-500/10">
                    <img
                        src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex"
                        alt="Profile"
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>
        </header>
    );
}
