import React, { useState, useEffect } from 'react';
import { Card, Table, Badge, Button } from '../components/UI';
import { DashboardLayout } from '../layouts/Layouts';
import { TrendingUp, BarChart3, Activity, Download, Zap } from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import axios from 'axios';
import { API_BASE_URL } from '../config';

export function OperationalAnalytics() {
    const [timeframe, setTimeframe] = useState('Monthly');
    const [vehicles, setVehicles] = useState([]);
    const [expenses, setExpenses] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [vRes, eRes] = await Promise.all([
                    axios.get(`${API_BASE_URL}/vehicles`),
                    axios.get(`${API_BASE_URL}/expenses`)
                ]);
                setVehicles(vRes.data);
                setExpenses(eRes.data);
            } catch (error) {
                console.error('Error fetching analytics data:', error);
            }
        };
        fetchData();
    }, []);

    const totalOpCost = expenses.reduce((acc, e) => {
        const val = parseFloat(e.cost.replace('$', '').replace(',', ''));
        return isNaN(val) ? acc : acc + val;
    }, 0);

    return (
        <DashboardLayout>
            <div className="space-y-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-white">Operational Analytics</h1>
                        <p className="text-zinc-500 mt-1">Deep dive into fleet performance and ROI.</p>
                    </div>
                    <div className="flex flex-wrap gap-2 bg-zinc-900/50 p-1.5 rounded-xl border border-zinc-800">
                        {['Daily', 'Weekly', 'Monthly', 'Yearly'].map((t) => (
                            <button
                                key={t}
                                onClick={() => setTimeframe(t)}
                                className={twMerge(
                                    "px-4 py-1.5 text-xs font-bold uppercase tracking-widest rounded-lg transition-all",
                                    timeframe === t
                                        ? "bg-purple-600 text-white shadow-lg shadow-purple-900/40"
                                        : "text-zinc-500 hover:text-zinc-300"
                                )}
                            >
                                {t}
                            </button>
                        ))}
                    </div>
                    <div className="flex gap-3">
                        <Button variant="secondary" className="gap-2"><Download className="w-4 h-4" /> Export Report</Button>
                        <Button className="gap-2"><Zap className="w-4 h-4" /> Generate Insights</Button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {[
                        { label: 'Avg Fleet ROI', value: '+18.4%', icon: TrendingUp, color: 'text-emerald-500' },
                        { label: 'Total Op Cost', value: `$${totalOpCost.toLocaleString()}`, icon: Activity, color: 'text-rose-500' },
                        { label: 'Fuel Efficiency', value: '4.2 km/L', icon: Zap, color: 'text-blue-500' },
                        { label: 'Assets Tracked', value: vehicles.length.toString(), icon: BarChart3, color: 'text-purple-500' },
                    ].map((stat, i) => (
                        <Card key={i}>
                            <div className="flex items-center gap-4">
                                <div className={twMerge("p-3 rounded-2xl bg-zinc-900 border border-zinc-800", stat.color)}>
                                    <stat.icon className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-zinc-500 uppercase tracking-tighter">{stat.label}</p>
                                    <h3 className="text-2xl font-black text-white">{stat.value}</h3>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <Card title="Revenue vs Operational Costs" subtitle={`${timeframe} performance comparison`}>
                        <div className="h-64 flex items-end justify-between gap-4 mt-8 px-4">
                            {[
                                { rev: 80, exp: 50, mon: 'Jan' },
                                { rev: 100, exp: 45, mon: 'Feb' },
                                { rev: 70, exp: 60, mon: 'Mar' },
                                { rev: 85, exp: 40, mon: 'Apr' },
                                { rev: 110, exp: 55, mon: 'May' }
                            ].map((d, i) => (
                                <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                                    <div className="w-full flex gap-1 items-end h-[80%] relative">
                                        <div
                                            className="flex-1 bg-purple-500 rounded-t-lg transition-all duration-500"
                                            style={{ height: `${timeframe === 'Yearly' ? d.rev - 10 : d.rev}% ` }}
                                        />
                                        <div
                                            className="flex-1 bg-zinc-700 rounded-t-lg transition-all duration-500"
                                            style={{ height: `${timeframe === 'Yearly' ? d.exp + 10 : d.exp}% ` }}
                                        />
                                    </div>
                                    <span className="text-xs text-zinc-500 font-bold uppercase tracking-widest">{d.mon}</span>
                                </div>
                            ))}
                        </div>
                        <div className="flex justify-center gap-6 mt-6">
                            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-purple-500 rounded-full" /> <span className="text-xs text-zinc-400 font-bold uppercase tracking-wider">Revenue</span></div>
                            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-zinc-700 rounded-full" /> <span className="text-xs text-zinc-400 font-bold uppercase tracking-wider">Expense</span></div>
                        </div>
                    </Card>

                    <Card title="Vehicle Performance Index" subtitle="Ranking assets by service health status">
                        <Table
                            headers={['Asset Model', 'License Plate', 'Type', 'Status']}
                            data={vehicles}
                            renderRow={(v) => (
                                <tr key={v._id} className="border-b border-zinc-900 last:border-0">
                                    <td className="py-4 font-bold text-white">{v.name}</td>
                                    <td className="py-4 text-zinc-400 font-mono italic">{v.plate}</td>
                                    <td className="py-4 text-zinc-400">{v.type}</td>
                                    <td className="py-4">
                                        <Badge variant={v.status === 'Available' ? 'success' : 'warning'}>{v.status}</Badge>
                                    </td>
                                </tr>
                            )}
                        />
                    </Card>
                </div>
            </div>
        </DashboardLayout>
    );
}
