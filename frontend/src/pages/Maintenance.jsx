import React, { useState, useEffect } from 'react';
import { Card, Table, Badge, Button } from '../components/UI';
import { DashboardLayout } from '../layouts/Layouts';
import { Wrench, AlertCircle, CheckCircle2, DollarSign, Calendar, User, ClipboardList } from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import axios from 'axios';
import { API_BASE_URL } from '../config';

export function MaintenanceLogs() {
    const [logs, setLogs] = useState([]);
    const [vehicles, setVehicles] = useState([]);
    const [vehicle, setVehicle] = useState('');
    const [type, setType] = useState('');
    const [cost, setCost] = useState('');

    useEffect(() => {
        fetchLogs();
        fetchVehicles();
    }, []);

    const fetchLogs = async () => {
        try {
            const res = await axios.get(`${API_BASE_URL}/maintenance`);
            setLogs(res.data);
        } catch (error) {
            console.error('Error fetching logs:', error);
        }
    };

    const fetchVehicles = async () => {
        try {
            const res = await axios.get(`${API_BASE_URL}/vehicles`);
            setVehicles(res.data);
        } catch (error) {
            console.error('Error fetching vehicles:', error);
        }
    };

    const totalSpend = logs.reduce((acc, log) => {
        const value = parseFloat(log.cost.replace('$', '').replace(',', ''));
        return isNaN(value) ? acc : acc + value;
    }, 0);

    const handleAddLog = async () => {
        if (!vehicle || !type) return alert('Fill vehicle and type!');

        const newLogData = {
            vehicle,
            type,
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            cost: cost ? `$${cost}` : '$0',
            mechanic: 'Admin',
            status: 'In Shop'
        };

        try {
            const res = await axios.post(`${API_BASE_URL}/maintenance`, newLogData);
            setLogs([res.data, ...logs]);
            setVehicle('');
            setType('');
            setCost('');
            alert('Asset checked into shop!');
        } catch (error) {
            alert('Error adding log');
        }
    };

    return (
        <DashboardLayout>
            <div className="space-y-8">
                <div>
                    <h1 className="text-3xl font-bold text-white">Maintenance & Service</h1>
                    <p className="text-zinc-500 mt-1">Track vehicle health and service schedules.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {[
                        { label: 'Active In-Shop', value: logs.filter(l => l.status === 'In Shop').length + ' Assets', icon: Wrench, color: 'text-amber-500' },
                        { label: 'Service Alerts', value: logs.filter(l => l.status === 'In Shop').length + ' Due', icon: AlertCircle, color: 'text-rose-500' },
                        { label: 'Completion Rate', value: '98.2%', icon: CheckCircle2, color: 'text-emerald-500' },
                        { label: 'Total Spend (MTD)', value: `$${totalSpend.toLocaleString()}`, icon: DollarSign, color: 'text-zinc-400' },
                    ].map((stat, i) => (
                        <Card key={i}>
                            <div className="flex justify-between items-start">
                                <div className={twMerge("p-2 rounded-lg bg-zinc-900/50 border border-zinc-800", stat.color)}>
                                    <stat.icon className="w-5 h-5" />
                                </div>
                            </div>
                            <div className="mt-4">
                                <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest">{stat.label}</p>
                                <h3 className="text-2xl font-bold text-white mt-1">{stat.value}</h3>
                            </div>
                        </Card>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <Card className="lg:col-span-1" title="New Service Entry">
                        <div className="space-y-4 mt-4">
                            <div className="space-y-1">
                                <label className="text-xs text-zinc-500 font-medium">Vehicle Asset</label>
                                <select
                                    className="input-field w-full appearance-none"
                                    value={vehicle}
                                    onChange={(e) => setVehicle(e.target.value)}
                                >
                                    <option value="">Select vehicle...</option>
                                    {vehicles.map(v => (
                                        <option key={v._id} value={v.name}>{v.name}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs text-zinc-500 font-medium">Service Type</label>
                                <input
                                    type="text"
                                    className="input-field w-full"
                                    placeholder="e.g. Tire Rotation"
                                    value={type}
                                    onChange={(e) => setType(e.target.value)}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-xs text-zinc-500 font-medium">Start Date</label>
                                    <input type="date" className="input-field w-full" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs text-zinc-500 font-medium">Est. Cost</label>
                                    <input
                                        type="number"
                                        className="input-field w-full"
                                        placeholder="0.00"
                                        value={cost}
                                        onChange={(e) => setCost(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs text-zinc-500 font-medium">Mechanic Notes</label>
                                <textarea className="input-field w-full min-h-[100px]" placeholder="Detailed description..."></textarea>
                            </div>
                            <Button onClick={handleAddLog} className="w-full">Check Into Shop</Button>
                        </div>
                    </Card>

                    <Card className="lg:col-span-2" title="Service History" subtitle="Recent maintenance activities">
                        <Table
                            headers={['Vehicle', 'Service Type', 'Date', 'Cost', 'Mechanic', 'Status']}
                            data={logs}
                            renderRow={(item) => (
                                <tr key={item._id} className="border-b border-zinc-900 last:border-0 hover:bg-zinc-900/20 transition-colors">
                                    <td className="py-4 font-semibold text-white">{item.vehicle}</td>
                                    <td className="py-4 text-zinc-400">{item.type}</td>
                                    <td className="py-2 text-zinc-400 font-mono text-xs">{item.date}</td>
                                    <td className="py-4 text-zinc-400 font-medium">{item.cost}</td>
                                    <td className="py-4 text-zinc-400">{item.mechanic}</td>
                                    <td className="py-4">
                                        <Badge variant={item.status === 'Completed' ? 'success' : 'warning'}>{item.status}</Badge>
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
