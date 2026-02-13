import React, { useState } from 'react';
import { calculateROI } from '../services/api';
import { DollarSign, Users, TrendingUp, AlertCircle, AlertTriangle, Check, ArrowRight, Loader2 } from 'lucide-react';

const Calculator = () => {
    const [formData, setFormData] = useState({
        users: '',
        cloudCost: ''
    });
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setResult(null);

        try {
            // Artificial delay for better UX feeling
            await new Promise(resolve => setTimeout(resolve, 800));

            const response = await calculateROI({
                users: parseInt(formData.users),
                cloudCost: parseFloat(formData.cloudCost)
            });
            setResult(response.data);
        } catch (err) {
            setError(err.response?.data?.message || 'Calculation failed. Please check your inputs.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-16 animate-fade-in-up">
                <span className="inline-block py-1 px-3 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold tracking-wider uppercase mb-4">
                    AI-Powered Analysis
                </span>
                <h1 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">
                    Calculate Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-500">Cloud ROI</span>
                </h1>
                <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
                    Discover how much you can save by optimizing your infrastructure.
                    Our advanced algorithm analyzes your usage patterns to predict savings.
                </p>
            </div>

            <div className="grid lg:grid-cols-12 gap-12 items-start">
                {/* Calculator Form */}
                <div className="lg:col-span-5 animate-fade-in-up animate-delay-100">
                    <div className="glass-panel rounded-2xl p-8 sticky top-32">
                        <h2 className="text-2xl font-bold text-slate-900 mb-6">Input Your Metrics</h2>

                        <form onSubmit={handleSubmit} className="space-y-8">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">
                                    Total Active Users
                                </label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Users className="h-5 w-5 text-indigo-400 group-focus-within:text-indigo-600 transition-colors" />
                                    </div>
                                    <input
                                        type="number"
                                        required
                                        min="50"
                                        placeholder="e.g. 5000"
                                        className="block w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all shadow-sm"
                                        value={formData.users}
                                        onChange={(e) => setFormData({ ...formData, users: e.target.value })}
                                    />
                                </div>
                                <p className="mt-2 text-xs text-slate-500">Minimum 50 users required for accurate analysis.</p>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">
                                    Monthly Cloud Spend ($)
                                </label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <DollarSign className="h-5 w-5 text-indigo-400 group-focus-within:text-indigo-600 transition-colors" />
                                    </div>
                                    <input
                                        type="number"
                                        required
                                        min="0"
                                        placeholder="e.g. 2500"
                                        className="block w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all shadow-sm"
                                        value={formData.cloudCost}
                                        onChange={(e) => setFormData({ ...formData, cloudCost: e.target.value })}
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full flex items-center justify-center py-4 px-6 border border-transparent rounded-xl shadow-lg shadow-indigo-500/30 text-base font-bold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-70 disabled:cursor-not-allowed transition-all transform hover:-translate-y-0.5"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />
                                        Analyzing Data...
                                    </>
                                ) : (
                                    <>
                                        Calculate Potential Savings
                                        <ArrowRight className="ml-2 -mr-1 h-5 w-5" />
                                    </>
                                )}
                            </button>
                        </form>

                        {error && (
                            <div className="mt-6 p-4 bg-red-50 border border-red-100 rounded-xl flex items-start animate-fade-in-up">
                                <AlertCircle className="w-5 h-5 text-red-600 mr-3 mt-0.5 shrink-0" />
                                <p className="text-sm text-red-700">{error}</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Results Section */}
                <div className="lg:col-span-7 space-y-8">
                    {!result ? (
                        <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center p-12 glass-panel border-dashed border-2 border-slate-300 rounded-2xl animate-fade-in-up animate-delay-200">
                            <div className="bg-slate-100 p-6 rounded-full mb-6">
                                <TrendingUp className="w-12 h-12 text-slate-300" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Ready to crunch the numbers</h3>
                            <p className="text-slate-500 max-w-sm">
                                Enter your current metrics on the left to generate a detailed ROI report and optimization strategy.
                            </p>
                        </div>
                    ) : (
                        <div className="animate-fade-in-up">
                            {/* Primary Result Card */}
                            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 text-white shadow-2xl mb-8 relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                                    <DollarSign size={200} />
                                </div>

                                <div className="relative z-10 grid md:grid-cols-2 gap-8">
                                    <div>
                                        <p className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-1">Projected Annual Savings</p>
                                        <div className="text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300 mb-4">
                                            ₹{((result.revenue - result.cloudCost) * 12).toLocaleString()}
                                        </div>
                                        <div className="flex items-center space-x-2 text-sm text-slate-300 bg-white/10 w-fit px-3 py-1 rounded-full">
                                            <span>Monthly: ₹{(result.revenue - result.cloudCost).toLocaleString()}</span>
                                        </div>
                                    </div>

                                    <div className="flex flex-col justify-center">
                                        <div className="flex items-end mb-2">
                                            <span className={`text-6xl font-display font-bold ${Number(result.roiPercentage) >= 25 ? 'text-emerald-400' : 'text-amber-400'}`}>
                                                {result.roiPercentage}%
                                            </span>
                                            <span className="text-xl font-bold text-slate-400 mb-4 ml-2">ROI</span>
                                        </div>
                                        <p className="text-slate-400 text-sm">Return on Cloud Investment</p>
                                    </div>
                                </div>
                            </div>

                            {/* Secondary Metrics Grid */}
                            <div className="grid sm:grid-cols-2 gap-6 mb-8">
                                <div className="glass-card p-6 rounded-xl">
                                    <h4 className="text-slate-500 text-sm font-bold uppercase mb-2">Optimized Monthly cost</h4>
                                    <p className="text-3xl font-display font-bold text-slate-900">₹{result.cloudCost.toLocaleString()}</p>
                                    <div className="mt-2 text-xs text-slate-500 flex items-center">
                                        <div className="w-2 h-2 rounded-full bg-blue-500 mr-2"></div>
                                        Based on {result.plan} Plan
                                    </div>
                                </div>

                                <div className="glass-card p-6 rounded-xl">
                                    <h4 className="text-slate-500 text-sm font-bold uppercase mb-2">Health Status</h4>
                                    <div className="flex items-center">
                                        {Number(result.roiPercentage) >= 25 ? (
                                            <div className="flex items-center text-emerald-600 font-bold text-lg">
                                                <div className="bg-emerald-100 p-1.5 rounded-full mr-2">
                                                    <Check className="w-5 h-5" />
                                                </div>
                                                Healthy State
                                            </div>
                                        ) : (
                                            <div className="flex items-center text-amber-600 font-bold text-lg">
                                                <div className="bg-amber-100 p-1.5 rounded-full mr-2">
                                                    <AlertTriangle className="w-5 h-5" />
                                                </div>
                                                Optimization Needed
                                            </div>
                                        )}
                                    </div>
                                    <p className="mt-2 text-xs text-slate-500">{result.statusMessage}</p>
                                </div>
                            </div>

                            {/* Recommendations */}
                            {result.recommendations && result.recommendations.length > 0 && (
                                <div className="glass-panel p-8 rounded-2xl">
                                    <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
                                        <FlashIcon className="w-6 h-6 text-yellow-500 mr-3" />
                                        Optimization Recommendations
                                    </h3>
                                    <div className="space-y-4">
                                        {result.recommendations.map((rec, index) => (
                                            <div key={index} className="flex items-start p-4 bg-white rounded-xl border border-slate-100 hover:shadow-md transition-shadow">
                                                <div className={`mt-1 mr-4 flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${Number(result.roiPercentage) >= 25 ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
                                                    }`}>
                                                    <span className="font-bold text-sm">{index + 1}</span>
                                                </div>
                                                <p className="text-slate-700 leading-relaxed font-medium">{rec}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

// Start Icon helper
const FlashIcon = ({ className }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
);

export default Calculator;
