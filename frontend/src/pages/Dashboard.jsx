import React, { useState, useEffect } from 'react';
import { Card, Badge, Table } from '../components/UI';
import { DashboardLayout } from '../layouts/Layouts';
import { Truck, AlertTriangle, TrendingUp, Package, Bell } from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import axios from 'axios';
import { API_BASE_URL } from '../config';


export function Dashboard() {
    const [liveTrips, setLiveTrips] = useState([]);
    const [stats, setStats] = useState([
        { label: 'Active Fleet', value: '0', icon: Truck, trend: 'Live', color: 'text-purple-500' },
        { label: 'Maintenance Alerts', value: '0', icon: AlertTriangle, trend: 'Priority', color: 'text-rose-500' },
        { label: 'Utilization Rate', value: '0%', icon: TrendingUp, trend: 'Real-time', color: 'text-emerald-500' },
        { label: 'Total Trips', value: '0', icon: Package, trend: 'Total', color: 'text-blue-500' },
    ]);
    const [showNotifications, setShowNotifications] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [tripsRes, vehiclesRes, maintenanceRes] = await Promise.all([
                    axios.get(`${API_BASE_URL}/trips`),
                    axios.get(`${API_BASE_URL}/vehicles`),
                    axios.get(`${API_BASE_URL}/maintenance`)
                ]);

                const trips = tripsRes.data;
                const vehicles = vehiclesRes.data;
                const maintenance = maintenanceRes.data;

                setLiveTrips(trips.slice(0, 5));

                const activeFleet = vehicles.filter(v => v.status === 'In Transit').length;
                const maintenanceAlerts = maintenance.filter(m => m.status === 'In Shop').length;
                const utilization = vehicles.length > 0 ? ((vehicles.filter(v => v.status !== 'Available').length / vehicles.length) * 100).toFixed(1) : 0;

                setStats([
                    { label: 'Active Fleet', value: activeFleet.toString(), icon: Truck, trend: `of ${vehicles.length}`, color: 'text-purple-500' },
                    { label: 'Maintenance Alerts', value: maintenanceAlerts.toString(), icon: AlertTriangle, trend: 'In Progress', color: 'text-rose-500' },
                    { label: 'Utilization Rate', value: `${utilization}%`, icon: TrendingUp, trend: 'Capacity', color: 'text-emerald-500' },
                    { label: 'Total Loads', value: trips.length.toString(), icon: Package, trend: 'Trips', color: 'text-blue-500' },
                ]);

            } catch (error) {
                console.error('Error fetching dashboard data:', error);
            }
        };
        fetchData();
    }, []);

    const toggleNotifications = () => {
        setShowNotifications(!showNotifications);
        if (!showNotifications) {
            document.getElementById('notifications-panel')?.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <DashboardLayout>
            <div className="space-y-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-white">Fleet Overview</h1>
                        <p className="text-zinc-500 mt-1">Real-time operational summary for today, Feb 21st.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={toggleNotifications}
                            className={twMerge(
                                "p-2.5 bg-zinc-900 border border-zinc-800 rounded-xl transition-all relative overflow-hidden group",
                                showNotifications ? "border-purple-500/50 text-purple-400" : "text-zinc-400 hover:text-white"
                            )}
                        >
                            <Bell className={twMerge("w-5 h-5 transition-transform", showNotifications && "scale-110")} />
                            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-zinc-900 animate-pulse"></span>
                            <div className="absolute inset-0 bg-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </button>
                        <Badge variant="purple">System Online</Badge>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, i) => (
                        <Card key={i} className="hover:border-purple-500/30 transition-all group">
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="text-sm font-medium text-zinc-500">{stat.label}</p>
                                    <h3 className="text-2xl font-bold text-white mt-1">{stat.value}</h3>
                                    <p className={twMerge("text-xs font-semibold mt-2", stat.trend.includes('+') ? 'text-emerald-500' : 'text-rose-500')}>
                                        {stat.trend}
                                    </p>
                                </div>
                                <div className={twMerge("p-3 rounded-xl bg-zinc-900 border border-zinc-800", stat.color)}>
                                    <stat.icon className="w-6 h-6" />
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <Card className="lg:col-span-2" title="Live Trip Monitor" subtitle="Active shipments and logistics flow">
                        <Table
                            headers={['Trip ID', 'Vehicle', 'Driver', 'Destination', 'Status', 'Start Time']}
                            data={liveTrips}
                            renderRow={(trip) => (
                                <tr key={trip._id}>
                                    <td className="py-4 text-sm font-semibold text-white">{trip.tripId}</td>
                                    <td className="py-4 text-sm text-zinc-400">{trip.vehicle}</td>
                                    <td className="py-4 text-sm text-zinc-400">{trip.driver}</td>
                                    <td className="py-4 text-sm text-zinc-400 font-medium">{trip.destination}</td>
                                    <td className="py-4">
                                        <Badge variant={trip.status === 'In Transit' ? 'info' : trip.status === 'Delayed' ? 'danger' : 'success'}>
                                            {trip.status}
                                        </Badge>
                                    </td>
                                    <td className="py-4 text-sm text-zinc-500">{new Date(trip.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
                                </tr>
                            )}
                        />
                    </Card>

                    <Card
                        id="notifications-panel"
                        title="Notifications"
                        subtitle="Recent system and fleet updates"
                        className={twMerge(
                            "transition-all duration-500",
                            showNotifications && "ring-2 ring-purple-500/50 bg-purple-500/5 border-purple-500/30 shadow-[0_0_30px_rgba(168,85,247,0.1)]"
                        )}
                    >
                        <div className="space-y-6 mt-4">
                            {[
                                { title: 'Maintenance Due', msg: 'Vehicle KA-01-2234 requires oil change in 50km.', time: '10m ago', type: 'warning' },
                                { title: 'New Trip Dispatched', msg: 'Route #882 assigned to M. Khan.', time: '45m ago', type: 'info' },
                                { title: 'Trip Delayed', msg: 'Heavy traffic at Mumbai bypass for TRP-1045.', time: '1h ago', type: 'danger' },
                            ].map((notif, i) => (
                                <div key={i} className="flex gap-4 group cursor-pointer">
                                    <div className={twMerge(
                                        "w-1 h-12 rounded-full",
                                        notif.type === 'warning' ? 'bg-amber-500' : notif.type === 'danger' ? 'bg-rose-500' : 'bg-blue-500'
                                    )} />
                                    <div>
                                        <h4 className="text-sm font-semibold text-white group-hover:text-purple-400 transition-colors">{notif.title}</h4>
                                        <p className="text-xs text-zinc-500 mt-0.5 line-clamp-1">{notif.msg}</p>
                                        <span className="text-[10px] uppercase tracking-wider text-zinc-600 mt-1 block font-bold">{notif.time}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button
                            onClick={() => alert('No more notifications')}
                            className="w-full mt-6 text-sm font-semibold text-purple-400 hover:text-purple-300 transition-colors py-2 border border-zinc-800 rounded-lg group overflow-hidden relative"
                        >
                            <span className="relative z-10">View All Notifications</span>
                            <div className="absolute inset-0 bg-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </button>
                    </Card>
                </div>
            </div>
        </DashboardLayout>
    );
}
