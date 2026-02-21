import React, { useState } from 'react';
import { Card, Table, Badge, Button } from '../components/UI';
import { DashboardLayout } from '../layouts/Layouts';
import { TrendingUp, BarChart3, PieChart, Activity, Download, Zap } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

export function OperationalAnalytics() {
    const [timeframe, setTimeframe] = useState('Monthly');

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
                        { label: 'Total Op Cost', value: timeframe === 'Yearly' ? '$3.2M' : '$284k', icon: Activity, color: 'text-rose-500' },
                        { label: 'Fuel Efficiency', value: '4.2 km/L', icon: Zap, color: 'text-blue-500' },
                        { label: 'Asset Utilization', value: '92%', icon: BarChart3, color: 'text-purple-500' },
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

                    <Card title="Vehicle Financial Performance" subtitle="Ranking assets by net profitability">
                        <Table
                            headers={['Asset Model', 'Gross Rev', 'Net Profit', 'Health Score']}
                            data={[
                                { model: 'Volvo FH16', rev: '$12,400', profit: '$8,200', score: 98 },
                                { model: 'Scania R500', rev: '$10,200', profit: '$6,400', score: 94 },
                                { model: 'Tata Prima', rev: '$8,900', profit: '$4,100', score: 82 },
                                { model: 'MAN TGX', rev: '$11,100', profit: '$7,300', score: 91 },
                            ]}
                            renderRow={(row, idx) => (
                                <tr key={idx} className="border-b border-zinc-900 last:border-0 hover:bg-zinc-900/20 transition-colors">
                                    <td className="py-4 font-bold text-white">{row.model}</td>
                                    <td className="py-4 text-emerald-500 font-mono font-bold tracking-tight">{row.rev}</td>
                                    <td className="py-4 text-white font-mono font-bold tracking-tight">{row.profit}</td>
                                    <td className="py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="flex-1 h-2 bg-zinc-900 border border-zinc-800 rounded-full overflow-hidden">
                                                <div className="h-full bg-purple-500 rounded-full shadow-[0_0_10px_rgba(168,85,247,0.4)]" style={{ width: `${row.score}% ` }} />
                                            </div>
                                            <span className="text-xs font-black text-zinc-500 font-mono italic">{row.score}%</span>
                                        </div>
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
