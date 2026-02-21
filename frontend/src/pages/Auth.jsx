import React from 'react';
import { Card, Button, Badge } from '../components/UI';
import { AuthLayout } from '../layouts/Layouts';
import { Link, useNavigate } from 'react-router-dom';
import {
    Truck,
    Mail,
    Lock,
    ChevronRight,
    ShieldCheck,
    Info,
    CheckCircle2,
    Globe,
    ArrowRight,
    User
} from 'lucide-react';
import { twMerge } from 'tailwind-merge';

export function Signup() {
    const navigate = useNavigate();
    return (
        <div className="min-h-screen bg-[#0a0a0c] flex flex-col font-['Inter'] px-4 py-8">
            {/* Page Header */}
            <header className="max-w-7xl mx-auto w-full flex justify-between items-center mb-12">
                <div className="flex items-center gap-2">
                    <div className="bg-purple-600 p-1.5 rounded-lg">
                        <Truck className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-white font-bold text-xl tracking-tight">FleetFlow</span>
                </div>
                <span className="text-zinc-500 text-[11px] font-black uppercase tracking-widest">Logistics Management System</span>
            </header>

            <main className="flex-1 flex flex-col items-center justify-center max-w-md mx-auto w-full space-y-4">
                <Card className="w-full bg-[#121214] border-zinc-800/50 p-6 shadow-2xl relative overflow-hidden">
                    <div className="flex flex-col items-center text-center mb-6">
                        <div className="bg-purple-500/10 p-2 rounded-xl mb-3 border border-purple-500/20">
                            <Truck className="w-6 h-6 text-purple-500" />
                        </div>
                        <h1 className="text-xl font-black text-white tracking-tight uppercase">Join FleetFlow</h1>
                        <p className="text-zinc-500 text-xs mt-2 leading-relaxed font-medium max-w-[280px]">
                            Create your logistics workspace and manage your fleet efficiently.
                        </p>
                    </div>

                    <form className="space-y-6">
                        {/* Section 1 */}
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <label className="text-[9px] font-black text-zinc-400 uppercase tracking-widest ml-1">Full Name</label>
                                    <input type="text" className="input-field w-full h-10 bg-zinc-900/50 border-zinc-800 focus:border-purple-500/50 text-sm" placeholder="A. Pierce" />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[9px] font-black text-zinc-400 uppercase tracking-widest ml-1">Work Email</label>
                                    <input type="email" className="input-field w-full h-10 bg-zinc-900/50 border-zinc-800 focus:border-purple-500/50 text-sm" placeholder="alex@co.com" />
                                </div>
                            </div>
                        </div>

                        {/* Section 2 */}
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <label className="text-[9px] font-black text-zinc-400 uppercase tracking-widest ml-1">Role</label>
                                    <select className="input-field w-full h-10 bg-zinc-900/50 border-zinc-800 focus:border-purple-500/50 appearance-none cursor-pointer text-sm">
                                        <option>Fleet Manager</option>
                                        <option>Ops Supervisor</option>
                                    </select>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[9px] font-black text-zinc-400 uppercase tracking-widest ml-1">Org Name</label>
                                    <input type="text" className="input-field w-full h-10 bg-zinc-900/50 border-zinc-800 focus:border-purple-500/50 text-sm" placeholder="Logistics Inc." />
                                </div>
                            </div>
                        </div>

                        {/* Section 3 */}
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <label className="text-[9px] font-black text-zinc-400 uppercase tracking-widest ml-1">Password</label>
                                    <input type="password" className="input-field w-full h-10 bg-zinc-900/50 border-zinc-800 focus:border-purple-500/50 text-sm" placeholder="••••••••" />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[9px] font-black text-zinc-400 uppercase tracking-widest ml-1">Confirm</label>
                                    <input type="password" className="input-field w-full h-10 bg-zinc-900/50 border-zinc-800 focus:border-purple-500/50 text-sm" placeholder="••••••••" />
                                </div>
                            </div>
                        </div>

                        <div className="bg-zinc-900/40 border border-zinc-800/50 p-4 rounded-xl flex items-start gap-3">
                            <div className="pt-0.5">
                                <input type="checkbox" className="w-4 h-4 rounded border-zinc-700 bg-zinc-900 text-purple-600 focus:ring-purple-600/20 cursor-pointer" id="terms" />
                            </div>
                            <label htmlFor="terms" className="text-[11px] text-zinc-400 leading-tight font-semibold cursor-pointer select-none">
                                I agree to the <span className="text-white">Terms & Policy</span>.
                            </label>
                        </div>

                        <div className="pt-2 flex flex-col gap-4">
                            <Button
                                onClick={() => navigate('/dashboard')}
                                className="w-full h-12 bg-white text-zinc-950 hover:bg-zinc-100 font-black text-sm uppercase tracking-widest border-none"
                            >
                                Create Account
                            </Button>

                            <Link to="/login" className="w-full text-center">
                                <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest hover:text-purple-500 transition-colors pointer-events-auto cursor-pointer">
                                    Back to Login
                                </span>
                            </Link>
                        </div>
                        <div className="flex items-center justify-center gap-2 text-[10px] text-zinc-600 uppercase font-black tracking-[0.3em] pt-4">
                            <ShieldCheck className="w-4 h-4 text-amber-500/50" />
                            Enterprise grade data encryption active
                        </div>
                    </form>
                </Card>

            </main>

            <footer className="max-w-7xl mx-auto w-full flex justify-between items-center py-12 text-[11px] text-zinc-600 font-black uppercase tracking-[0.2em] mt-auto">
                <span>© 2026 FleetFlow Inc. All rights reserved.</span>
                <div className="flex gap-8">
                    <a href="#" className="hover:text-zinc-400 transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-zinc-400 transition-colors">Terms of Service</a>
                    <a href="#" className="hover:text-zinc-400 transition-colors">Support</a>
                </div>
            </footer>
        </div>
    );
}

export function Login() {
    const navigate = useNavigate();
    return (
        <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center font-['Inter'] p-6 overflow-hidden relative">
            {/* Decorative Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-purple-900/5 blur-[120px] rounded-full pointer-events-none"></div>

            <Card className="w-full max-w-sm bg-[#121214] border-zinc-800/80 p-8 shadow-[0_40px_80px_-15px_rgba(0,0,0,0.8)] relative z-10 border-t-zinc-700/30">
                <div className="flex flex-col items-center mb-8">
                    <div className="flex items-center gap-3 mb-6 group cursor-default">
                        <div className="bg-purple-600 p-2 rounded-xl shadow-lg shadow-purple-600/20 group-hover:scale-105 transition-transform duration-500">
                            <Truck className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-purple-500 font-black text-2xl tracking-tighter uppercase italic">FleetFlow</span>
                    </div>

                    <h1 className="text-xl font-black text-white tracking-tight uppercase">Lite Login</h1>
                    <p className="text-zinc-500 text-xs mt-2 font-bold tracking-tight text-center max-w-[240px] leading-relaxed">Enter your credentials to access the fleet dashboard.</p>
                </div>

                <form className="space-y-6">
                    <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-zinc-500 uppercase tracking-widest flex items-center gap-2 ml-1">
                            Professional Role <span className="text-rose-500 text-xs">*</span>
                        </label>
                        <div className="relative">
                            <select className="input-field w-full h-11 bg-zinc-900/50 border-zinc-800 focus:border-purple-500/50 transition-all appearance-none cursor-pointer pl-4 pr-10 font-bold text-zinc-300 text-sm">
                                <option>Fleet Manager</option>
                                <option>Operations Head</option>
                                <option>Logistics Admin</option>
                            </select>
                            <ChevronRight className="absolute right-4 top-3.5 w-3.5 h-3.5 text-zinc-600 pointer-events-none rotate-90" />
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-zinc-500 uppercase tracking-widest ml-1">Work Email</label>
                        <div className="relative group">
                            <Mail className="absolute left-4 top-3.5 w-3.5 h-3.5 text-zinc-600 group-focus-within:text-purple-500 transition-all duration-300" />
                            <input type="email" className="input-field w-full h-11 pl-11 bg-zinc-900/50 border-zinc-800 focus:border-purple-500/50 font-bold text-sm" placeholder="name@fleetflow.com" />
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <div className="flex justify-between items-center ml-1">
                            <label className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Password</label>
                            <a href="#" className="text-[9px] font-black text-purple-600 hover:text-purple-400 uppercase tracking-[0.1em] transition-colors">Forgot?</a>
                        </div>
                        <div className="relative group">
                            <Lock className="absolute left-4 top-3.5 w-3.5 h-3.5 text-zinc-600 group-focus-within:text-purple-500 transition-all duration-300" />
                            <input type="password" placeholder="••••••••" className="input-field w-full h-11 pl-11 bg-zinc-900/50 border-zinc-800 focus:border-purple-500/50 font-bold text-sm" />
                        </div>
                    </div>

                    <div className="flex items-center gap-2.5 py-1 select-none">
                        <input type="checkbox" className="w-4 h-4 rounded border-zinc-800 bg-zinc-900 text-purple-600 focus:ring-purple-500/20 cursor-pointer" id="remember-me" />
                        <label htmlFor="remember-me" className="text-xs text-zinc-400 font-bold cursor-pointer hover:text-zinc-300 transition-colors tracking-tight">Remember device</label>
                    </div>

                    <Button
                        onClick={() => navigate('/dashboard')}
                        className="w-full h-12 bg-purple-600 text-white font-black text-sm uppercase tracking-[0.15em] border-none shadow-xl shadow-purple-950/20 flex items-center justify-center gap-2 group transition-all active:scale-[0.97]"
                    >
                        Sign in
                        <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1 duration-300" />
                    </Button>

                    <div className="flex flex-col items-center gap-3 pt-2">
                        <p className="text-[9px] font-black text-zinc-600 uppercase tracking-widest">New to FleetFlow?</p>
                        <Link to="/signup" className="w-full">
                            <Button variant="secondary" className="w-full h-10 bg-zinc-900/50 border border-zinc-800 hover:border-purple-500/50 text-purple-400 font-black text-[9px] uppercase tracking-[0.2em] transition-all">
                                Create an Account
                            </Button>
                        </Link>
                    </div>

                    <div className="flex flex-col items-center gap-2 pt-4 opacity-50">
                        <div className="flex items-center gap-2 text-[8px] text-zinc-600 font-black uppercase tracking-[0.2em]">
                            <ShieldCheck className="w-3 h-3 text-zinc-700" />
                            Authorized personnel only
                        </div>
                    </div>
                </form>
            </Card>

            <div className="flex gap-12 mt-12 relative z-10">
                <a href="#" className="flex items-center gap-2.5 text-[11px] font-black text-zinc-500 hover:text-purple-400 uppercase tracking-[0.2em] transition-all duration-300">
                    <Globe className="w-4 h-4" /> Support Portal
                </a>
                <a href="#" className="flex items-center gap-2.5 text-[11px] font-black text-zinc-500 hover:text-purple-400 uppercase tracking-[0.2em] transition-all duration-300">
                    <ShieldCheck className="w-4 h-4" /> Security Policy
                </a>
            </div>

            <footer className="fixed bottom-0 left-0 w-full border-t border-zinc-900/50 bg-black/40 backdrop-blur-xl px-12 py-6 flex justify-between items-center z-20">
                <div className="flex items-center gap-8">
                    <span className="text-[11px] font-black text-zinc-700 uppercase tracking-[0.25em]">© 2026 FleetFlow Int. Build 2.4.0-STABLE</span>
                    <div className="flex items-center gap-2.5 bg-zinc-900/50 px-3 py-1.5 rounded-full border border-zinc-800/30">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.4)]"></div>
                        <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Servers: Operational</span>
                    </div>
                </div>
                <div className="flex gap-4">
                    <Badge variant="neutral" className="bg-zinc-950/50 text-zinc-600 border-zinc-900 text-[10px] px-4 py-1 font-black tracking-widest uppercase">TLS 1.3 SECURED</Badge>
                    <Badge variant="neutral" className="bg-zinc-950/50 text-zinc-600 border-zinc-900 text-[10px] px-4 py-1 font-black tracking-widest uppercase">GDPR COMPLIANT</Badge>
                </div>
            </footer>
        </div>
    );
}
