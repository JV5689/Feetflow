import React, { useState, useEffect } from 'react';
import { Card, Table, Badge, Button } from '../components/UI';
import { DashboardLayout } from '../layouts/Layouts';
import { Wallet, Fuel, Droplet, Receipt, ArrowUpRight, BarChartHorizontal } from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import axios from 'axios';
import { API_BASE_URL } from '../config';

export function Expenses() {
    const [transactions, setTransactions] = useState([]);
    const [tripId, setTripId] = useState('');
    const [fuel, setFuel] = useState('');
    const [price, setPrice] = useState('1.10');

    useEffect(() => {
        fetchExpenses();
    }, []);

    const fetchExpenses = async () => {
        try {
            const res = await axios.get(`${API_BASE_URL}/expenses`);
            setTransactions(res.data);
        } catch (error) {
            console.error('Error fetching expenses:', error);
        }
    };

    const handleReconcile = async () => {
        if (!fuel) return alert('Enter fuel liters!');

        const totalCost = (parseFloat(fuel) * parseFloat(price)).toFixed(2);
        const transactionToUpdate = transactions.find(t => t.tripId === tripId);

        if (!transactionToUpdate) return alert('Trip ID not found in records!');

        try {
            const res = await axios.put(`${API_BASE_URL}/expenses/${transactionToUpdate._id}`, {
                fuel: `${fuel}L`,
                cost: `$${totalCost}`,
                status: 'Reconciled'
            });

            setTransactions(transactions.map(t => t._id === transactionToUpdate._id ? res.data : t));
            alert('Transaction reconciled and committed!');
            setFuel('');
        } catch (error) {
            alert('Error reconciling transaction');
        }
    };

    const totalExpenditure = transactions.reduce((acc, t) => {
        const val = parseFloat(t.cost.replace('$', '').replace(',', ''));
        return isNaN(val) ? acc : acc + val;
    }, 0);

    return (
        <DashboardLayout>
            <div className="space-y-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-white">Expenses & Ledger</h1>
                        <p className="text-zinc-500 mt-1">Operational cost tracking and reconciliation.</p>
                    </div>
                    <Button variant="secondary" className="gap-2"><ArrowUpRight className="w-4 h-4" /> Export Report</Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { label: 'Total Expenditure', value: `$${totalExpenditure.toLocaleString()}`, icon: Wallet, color: 'text-purple-500' },
                        { label: 'Avg Fuel Efficiency', value: '3.8 km/L', icon: Fuel, color: 'text-blue-500' },
                        { label: 'Total Transactions', value: transactions.length.toString(), icon: Droplet, color: 'text-rose-500' },
                    ].map((stat, i) => (
                        <Card key={i}>
                            <div className="flex justify-between items-center">
                                <div>
                                    <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest">{stat.label}</p>
                                    <h3 className="text-2xl font-bold text-white mt-1">{stat.value}</h3>
                                </div>
                                <div className={twMerge("p-3 rounded-xl bg-zinc-900/50 border border-zinc-800", stat.color)}>
                                    <stat.icon className="w-6 h-6" />
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <Card className="lg:col-span-2" title="Transaction Ledger" subtitle="Detailed breakdown of trip-wise costs">
                        <Table
                            headers={['Date', 'Trip ID', 'Vehicle', 'Fuel Log', 'Total Cost', 'Status']}
                            data={transactions}
                            renderRow={(item) => (
                                <tr key={item._id} className="border-b border-zinc-900 last:border-0 hover:bg-zinc-900/20 transition-colors">
                                    <td className="py-4 text-xs font-mono text-zinc-500 uppercase font-bold">{item.date}</td>
                                    <td className="py-4 font-semibold text-white">{item.tripId}</td>
                                    <td className="py-4 text-zinc-400">{item.vehicle}</td>
                                    <td className="py-4">
                                        <div className="flex items-center gap-1.5 text-zinc-400">
                                            <Fuel className="w-3 h-3 text-zinc-600" /> {item.fuel}
                                        </div>
                                    </td>
                                    <td className="py-4 font-bold text-white">{item.cost}</td>
                                    <td className="py-4">
                                        <Badge variant={item.status === 'Reconciled' ? 'success' : 'warning'}>{item.status}</Badge>
                                    </td>
                                </tr>
                            )}
                        />
                    </Card>

                    <div className="space-y-8">
                        <Card title="Reconcile Trip" subtitle="Commit trip logs to ledger">
                            <div className="space-y-4 mt-4">
                                <div className="space-y-1">
                                    <label className="text-xs text-zinc-500 font-medium">Select Trip ID</label>
                                    <select
                                        className="input-field w-full appearance-none"
                                        value={tripId}
                                        onChange={(e) => setTripId(e.target.value)}
                                    >
                                        <option value="">Select Trip...</option>
                                        {transactions.map(t => (
                                            <option key={t._id} value={t.tripId}>
                                                {t.tripId} ({t.status})
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-xs text-zinc-500 font-medium">Fuel Liters</label>
                                        <input
                                            type="number"
                                            className="input-field w-full"
                                            placeholder="0"
                                            value={fuel}
                                            onChange={(e) => setFuel(e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs text-zinc-500 font-medium">Unit Price</label>
                                        <input
                                            type="number"
                                            className="input-field w-full"
                                            placeholder="1.10"
                                            value={price}
                                            onChange={(e) => setPrice(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs text-zinc-500 font-medium">Maint. Surcharge</label>
                                    <input type="number" className="input-field w-full" placeholder="0.00" />
                                </div>
                                <Button onClick={handleReconcile} className="w-full">Commit Log</Button>
                            </div>
                        </Card>

                        <Card title="Cost Distribution">
                            <div className="h-40 flex items-end justify-between gap-2 px-2 mt-4">
                                {[45, 80, 20, 55, 30].map((h, i) => (
                                    <div key={i} className="flex-1 space-y-2">
                                        <div
                                            className="w-full bg-purple-500/20 hover:bg-purple-500/40 border border-purple-500/20 rounded-t-lg transition-all cursor-pointer"
                                            style={{ height: `${h}%` }}
                                        />
                                        <div className="text-[10px] text-zinc-500 text-center font-bold">W{i + 1}</div>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
