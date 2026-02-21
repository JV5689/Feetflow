import React, { useState, useMemo, useEffect } from 'react';
import { Card, Badge, Table, Button } from '../components/UI';
import { DashboardLayout } from '../layouts/Layouts';
import { Search, Plus, MoreVertical, Edit2, Trash2, Filter } from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import axios from 'axios';
import { API_BASE_URL } from '../config';

export function VehicleRegistry() {
    const [vehicles, setVehicles] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchVehicles();
    }, []);

    const fetchVehicles = async () => {
        try {
            const res = await axios.get(`${API_BASE_URL}/vehicles`);
            setVehicles(res.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching vehicles:', error);
            setLoading(false);
        }
    };

    const filteredVehicles = useMemo(() => {
        return vehicles.filter(v =>
            v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            v.plate.toLowerCase().includes(searchQuery.toLowerCase()) ||
            v.type.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [vehicles, searchQuery]);

    const handleDelete = async (id) => {
        if (confirm('Are you sure you want to remove this vehicle?')) {
            try {
                await axios.delete(`${API_BASE_URL}/vehicles/${id}`);
                setVehicles(vehicles.filter(v => v._id !== id));
                alert('Vehicle removed successfully');
            } catch (error) {
                alert('Error removing vehicle');
            }
        }
    };

    const handleAdd = async () => {
        const name = prompt('Enter Vehicle Name:');
        if (!name) return;
        const plate = prompt('Enter License Plate:');
        if (!plate) return;

        try {
            const res = await axios.post(`${API_BASE_URL}/vehicles`, {
                name,
                plate,
                type: 'General Cargo',
                capacity: '10t',
                odometer: '0km'
            });
            setVehicles([res.data, ...vehicles]);
            alert('Vehicle added successfully');
        } catch (error) {
            alert('Error adding vehicle');
        }
    };

    return (
        <DashboardLayout>
            <div className="space-y-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-white">Vehicle Registry</h1>
                        <p className="text-zinc-500 mt-1">Manage and monitor your fleet assets.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Button variant="secondary" className="gap-2">
                            <Filter className="w-4 h-4" /> Filter
                        </Button>
                        <Button onClick={handleAdd} className="gap-2">
                            <Plus className="w-4 h-4" /> Add New Vehicle
                        </Button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {[
                        { label: 'Total Assets', value: vehicles.length.toString(), color: 'border-zinc-800' },
                        { label: 'Fleet Health', value: '94%', color: 'border-emerald-500/20' },
                        { label: 'Maintenance Due', value: '5', color: 'border-rose-500/20' },
                        { label: 'Total Capacity', value: '820t', color: 'border-blue-500/20' },
                    ].map((c, i) => (
                        <Card key={i} className={twMerge("p-4 border-l-4", c.color)}>
                            <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">{c.label}</p>
                            <h3 className="text-2xl font-bold text-white mt-1">{c.value}</h3>
                        </Card>
                    ))}
                </div>

                <Card>
                    <div className="flex items-center gap-4 mb-8 bg-zinc-900/50 p-3 rounded-xl border border-zinc-800">
                        <Search className="w-5 h-5 text-zinc-500" />
                        <input
                            type="text"
                            placeholder="Search by name, model, license plate..."
                            className="bg-transparent border-none outline-none text-zinc-300 w-full"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    <Table
                        headers={['Name/Model', 'License Plate', 'Type', 'Capacity', 'Odometer', 'Status', 'Actions']}
                        data={filteredVehicles}
                        renderRow={(v) => (
                            <tr key={v._id} className="border-b border-zinc-900 last:border-0">
                                <td className="py-4">
                                    <div className="font-semibold text-white">{v.name}</div>
                                    <div className="text-xs text-zinc-500">Euro 6 Standard</div>
                                </td>
                                <td className="py-4 font-mono text-zinc-400">{v.plate}</td>
                                <td className="py-4 text-zinc-400">{v.type}</td>
                                <td className="py-4 text-zinc-400">{v.capacity}</td>
                                <td className="py-4 text-zinc-400">{v.odometer}</td>
                                <td className="py-4">
                                    <Badge variant={v.status === 'Available' ? 'success' : v.status === 'In Transit' ? 'info' : 'warning'}>
                                        {v.status}
                                    </Badge>
                                </td>
                                <td className="py-4 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <button className="p-2 text-zinc-500 hover:text-white hover:bg-zinc-800 rounded-lg transition-all"><Edit2 className="w-4 h-4" /></button>
                                        <button
                                            onClick={() => handleDelete(v._id)}
                                            className="p-2 text-zinc-500 hover:text-rose-500 hover:bg-rose-500/10 rounded-lg transition-all"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        )}
                    />
                </Card>
            </div>
        </DashboardLayout>
    );
}
