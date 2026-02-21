import React, { useState, useEffect } from 'react';
import { Card, Button, ProgressBar, Badge } from '../components/UI';
import { DashboardLayout } from '../layouts/Layouts';
import { Navigation, Ship, ChevronRight, MapPin, Watch, LayoutGrid, Truck, Users } from 'lucide-react';
import axios from 'axios';
import { API_BASE_URL } from '../config';

export function TripDispatcher() {
    const [trips, setTrips] = useState([]);
    const [vehicles, setVehicles] = useState([]);
    const [drivers, setDrivers] = useState([]);
    const [destination, setDestination] = useState('');
    const [vehicle, setVehicle] = useState('');
    const [driver, setDriver] = useState('');
    const [payload, setPayload] = useState(18.5);

    useEffect(() => {
        fetchTrips();
        fetchRelatedData();
    }, []);

    const fetchTrips = async () => {
        try {
            const res = await axios.get(`${API_BASE_URL}/trips`);
            setTrips(res.data);
        } catch (error) {
            console.error('Error fetching trips:', error);
        }
    };

    const fetchRelatedData = async () => {
        try {
            const [vRes, dRes] = await Promise.all([
                axios.get(`${API_BASE_URL}/vehicles`),
                axios.get(`${API_BASE_URL}/drivers`)
            ]);
            setVehicles(vRes.data.filter(v => v.status === 'Available'));
            setDrivers(dRes.data.filter(d => d.status === 'Off Duty' || d.status === 'Available'));
        } catch (error) {
            console.error('Error fetching vehicle/driver data:', error);
        }
    };

    const handleDispatch = async () => {
        if (!destination || !vehicle || !driver) {
            alert('Please fill in all dispatch details.');
            return;
        }

        const newTripData = {
            tripId: `TRP-${Math.floor(1000 + Math.random() * 9000)}`,
            vehicle,
            driver,
            destination,
            payload: `${payload}t`,
            progress: 0,
            status: 'Departing'
        };

        try {
            const res = await axios.post(`${API_BASE_URL}/trips`, newTripData);
            setTrips([res.data, ...trips]);
            alert('Trip dispatched successfully!');
            setDestination('');
            setVehicle('');
            setDriver('');
        } catch (error) {
            alert('Error dispatching trip');
        }
    };

    return (
        <DashboardLayout>
            <div className="space-y-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-white">Trip Dispatcher</h1>
                        <p className="text-zinc-500 mt-1">Assign vehicles and drivers to new routes.</p>
                    </div>
                    <Button variant="secondary" className="gap-2">
                        <LayoutGrid className="w-4 h-4" /> Live Map View
                    </Button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Dispatch Terminal Form */}
                    <div className="lg:col-span-5">
                        <Card title="Dispatch Terminal" subtitle="Route and payload configuration">
                            <div className="space-y-5 mt-6">
                                <div className="space-y-1">
                                    <label className="text-xs text-zinc-500 font-medium uppercase tracking-wider">Destination Hub</label>
                                    <div className="relative">
                                        <MapPin className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
                                        <input
                                            type="text"
                                            className="input-field w-full pl-10"
                                            placeholder="Search major hubs..."
                                            value={destination}
                                            onChange={(e) => setDestination(e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-xs text-zinc-500 font-medium uppercase tracking-wider">Available Vehicle</label>
                                    <select
                                        className="input-field w-full appearance-none"
                                        value={vehicle}
                                        onChange={(e) => setVehicle(e.target.value)}
                                    >
                                        <option value="">Select asset...</option>
                                        {vehicles.map(v => (
                                            <option key={v._id} value={v.name}>{v.name} ({v.plate})</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-xs text-zinc-500 font-medium uppercase tracking-wider">Assign Driver</label>
                                    <select
                                        className="input-field w-full appearance-none"
                                        value={driver}
                                        onChange={(e) => setDriver(e.target.value)}
                                    >
                                        <option value="">Select driver...</option>
                                        {drivers.map(d => (
                                            <option key={d._id} value={d.name}>{d.name} (Score: {d.score})</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="space-y-2 pt-2">
                                    <div className="flex justify-between items-center text-xs text-zinc-500">
                                        <label className="font-medium uppercase tracking-wider">Cargo Weight (Tons)</label>
                                        <span className="text-white font-bold">{payload}t</span>
                                    </div>
                                    <input
                                        type="range"
                                        min="1"
                                        max="40"
                                        step="0.5"
                                        className="w-full accent-purple-600 h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
                                        value={payload}
                                        onChange={(e) => setPayload(e.target.value)}
                                    />
                                </div>

                                <div className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl space-y-3">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-zinc-500">Estimated Distance:</span>
                                        <span className="text-white font-medium">420 km</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-zinc-500">Fuel Estimate:</span>
                                        <span className="text-white font-medium">124 L</span>
                                    </div>
                                </div>

                                <Button
                                    onClick={handleDispatch}
                                    className="w-full h-12 shadow-lg shadow-purple-500/20"
                                >
                                    <Navigation className="w-5 h-5 mr-2" /> Dispatch Trip Now
                                </Button>
                            </div>
                        </Card>
                    </div>

                    {/* Active Trip Cards */}
                    <div className="lg:col-span-7 space-y-6">
                        <div className="flex items-center justify-between px-2">
                            <h3 className="font-semibold text-zinc-300">Live Active Loads ({trips.length})</h3>
                            <button className="text-xs text-purple-400 hover:text-purple-300 font-bold uppercase tracking-widest">Refresh Tracking</button>
                        </div>

                        {trips.map((trip) => (
                            <Card key={trip._id} className="hover:bg-zinc-900/40 transition-colors border-zinc-800/50">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                    <div className="flex gap-4">
                                        <div className="w-12 h-12 bg-zinc-900 border border-zinc-800 rounded-xl flex items-center justify-center text-purple-500">
                                            <Truck className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-lg font-bold text-white">{trip.tripId}</span>
                                                <Badge variant={trip.status === 'In Transit' ? 'info' : 'warning'}>{trip.status}</Badge>
                                            </div>
                                            <div className="flex items-center gap-3 text-xs text-zinc-500 mt-1 font-medium">
                                                <span className="flex items-center gap-1"><Truck className="w-3 h-3" /> {trip.vehicle}</span>
                                                <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {trip.driver}</span>
                                                <span className="flex items-center gap-1"><Ship className="w-3 h-3" /> {trip.payload}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex-1 md:max-w-[200px] space-y-2">
                                        <div className="flex justify-between items-end">
                                            <span className="text-xs text-zinc-500 uppercase font-bold tracking-tighter">Route Progress</span>
                                            <span className="text-xs font-bold text-white">{trip.progress}%</span>
                                        </div>
                                        <ProgressBar progress={trip.progress} />
                                        <div className="flex items-center gap-1.5 text-[10px] text-zinc-600 font-bold">
                                            <Watch className="w-3 h-3" /> ETA: {trip.eta}
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <Button variant="ghost" className="p-2 h-10 w-10"><ChevronRight className="w-5 h-5 text-zinc-500" /></Button>
                                        <Button variant="secondary" className="text-xs h-10">Track Live</Button>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
