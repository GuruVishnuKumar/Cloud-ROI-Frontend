import React from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, Calculator, CreditCard, LayoutDashboard } from 'lucide-react';

const Navbar = () => {
    return (
        <nav className="fixed w-full z-50 top-0 start-0 glass-nav transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center space-x-3 group">
                            <div className="bg-indigo-600 p-2 rounded-lg group-hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-500/30">
                                <BarChart3 className="w-6 h-6 text-white" />
                            </div>
                            <span className="font-display font-bold text-xl text-slate-800 tracking-tight group-hover:text-indigo-600 transition-colors">
                                Cloud ROI
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-1">
                        <Link to="/" className="flex items-center px-4 py-2 rounded-full text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 transition-all">
                            Pricing
                        </Link>
                        <Link to="/calculator" className="flex items-center px-4 py-2 rounded-full text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 transition-all">
                            Calculator
                        </Link>
                        <Link to="/dashboard" className="flex items-center px-4 py-2 rounded-full text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 transition-all">
                            Dashboard
                        </Link>

                        <div className="h-6 w-px bg-slate-200 mx-2 self-center"></div>

                        <Link to="/login" className="flex items-center px-6 py-2 rounded-full text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-500/30 transition-all transform hover:-translate-y-0.5">
                            Get Started
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
