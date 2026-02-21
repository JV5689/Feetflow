import React, { useState, useMemo, useEffect } from 'react';
import { Card, Badge, Button } from '../components/UI';
import { DashboardLayout } from '../layouts/Layouts';
import { ShieldCheck, UserCheck, Star, AlertCircle, Search, SlidersHorizontal, MapPin, Phone } from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import axios from 'axios';
import { API_BASE_URL } from '../config';

export function DriverPerformance() {
    const [drivers, setDrivers] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        fetchDrivers();
    }, []);

    const fetchDrivers = async () => {
        try {
            const res = await axios.get(`${API_BASE_URL}/drivers`);
            setDrivers(res.data);
        } catch (error) {
            console.error('Error fetching drivers:', error);
        }
    };

    const filteredDrivers = useMemo(() => {
        return drivers.filter(d =>
            d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            d.id.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [drivers, searchQuery]);

    return (
        <DashboardLayout>
            <div className="space-y-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-white">Driver Safety & Performance</h1>
                        <p className="text-zinc-500 mt-1">Monitor driver metrics and compliance.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 bg-zinc-900/50 border border-zinc-800 rounded-xl px-3 py-2">
                            <Search className="w-4 h-4 text-zinc-500" />
                            <input
                                type="text"
                                placeholder="Search driver..."
                                className="bg-transparent border-none outline-none text-sm text-zinc-300"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <Button variant="secondary" className="gap-2"><SlidersHorizontal className="w-4 h-4" /> Filter</Button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {[
                        { label: 'Active Drivers', value: drivers.filter(d => d.status === 'On Route').length.toString(), icon: UserCheck, color: 'border-blue-500/20' },
                        { label: 'Avg Safety Score', value: drivers.length ? (drivers.reduce((acc, d) => acc + d.score, 0) / drivers.length).toFixed(1) : '0', icon: ShieldCheck, color: 'border-emerald-500/20' },
                        { label: 'Total Drivers', value: drivers.length.toString(), icon: AlertCircle, color: 'border-rose-500/20' },
                        { label: 'Top Performer', value: drivers.length ? drivers.sort((a, b) => b.score - a.score)[0].name : 'N/A', icon: Star, color: 'border-purple-500/20' },
                    ].map((c, i) => (
                        <Card key={i} className={twMerge("border-b-4", c.color)}>
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-500"><c.icon className="w-4 h-4" /></div>
                                <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest">{c.label}</p>
                            </div>
                            <h3 className="text-2xl font-bold text-white mt-3 font-mono">{c.value}</h3>
                        </Card>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {filteredDrivers.map((driver) => (
                        <Card key={driver._id} className="group hover:bg-zinc-900/40 transition-all border-zinc-800/50">
                            <div className="flex items-start justify-between">
                                <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center overflow-hidden">
                                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${driver.name}`} alt="" />
                                </div>
                                <Badge variant={driver.rating === 'Verified' ? 'success' : 'danger'}>{driver.rating}</Badge>
                            </div>

                            <div className="mt-4">
                                <h4 className="text-lg font-bold text-white">{driver.name}</h4>
                                <p className="text-xs text-zinc-500 font-mono">{driver.id}</p>
                            </div>

                            <div className="mt-6 grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <p className="text-[10px] text-zinc-600 font-bold uppercase">Safety Score</p>
                                    <div className="flex items-center gap-1.5">
                                        <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                                        <span className="text-sm font-bold text-white">{driver.score}</span>
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] text-zinc-600 font-bold uppercase">Trips Done</p>
                                    <span className="text-sm font-bold text-white">{driver.trips}</span>
                                </div>
                            </div>

                            <div className="mt-6 pt-4 border-t border-zinc-800/50 flex items-center justify-between">
                                <div className="flex items-center gap-1.5 text-[10px] text-zinc-500 font-medium font-mono uppercase">
                                    <MapPin className="w-3 h-3 text-purple-500" /> {driver.status}
                                </div>
                                <button className="p-2 bg-purple-500/10 text-purple-500 rounded-lg group-hover:bg-purple-500 group-hover:text-white transition-all">
                                    <Phone className="w-4 h-4" />
                                </button>
                            </div>
                        </Card>
                    ))}
                    {filteredDrivers.length === 0 && (
                        <div className="col-span-full py-12 text-center text-zinc-500">
                            No drivers found matching your search.
                        </div>
                    )}
                </div>
            </div>
        </DashboardLayout>
    );
}
