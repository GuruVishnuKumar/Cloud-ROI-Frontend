import React, { useEffect, useState } from 'react';
import { getDashboardData } from '../services/api';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
    AreaChart, Area, PieChart, Pie, Cell
} from 'recharts';
import { Users, DollarSign, TrendingUp, Activity, Cloud, PieChart as PieIcon, ArrowUpRight, Calendar, ArrowDownRight } from 'lucide-react';

const Dashboard = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const response = await getDashboardData();
            setData(response.data);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return (
        <div className="flex h-96 items-center justify-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
        </div>
    );

    if (!data) return (
        <div className="p-8 text-center glass-panel rounded-xl text-red-500">
            Failed to load data. Please try again later.
        </div>
    );

    const { kpi, predictions, revenueDistribution, recentActivity } = data;

    const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ec4899'];

    // KPICard Component
    const KPICard = ({ title, value, icon: Icon, trend, trendValue, colorClass }) => (
        <div className="glass-card p-6 rounded-2xl relative overflow-hidden group">
            <div className={`absolute top-0 right-0 p-4 opacity-5 transition-opacity group-hover:opacity-10 ${colorClass.replace('bg-', 'text-')}`}>
                <Icon size={80} />
            </div>

            <div className="flex items-center justify-between mb-4 relative z-10">
                <div className={`p-3 rounded-xl ${colorClass} bg-opacity-10 text-white shadow-lg`}>
                    <Icon className="w-6 h-6" />
                </div>
                {trend && (
                    <div className={`flex items-center text-xs font-bold px-2 py-1 rounded-full ${trend === 'up' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                        {trend === 'up' ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
                        {trendValue}
                    </div>
                )}
            </div>

            <div className="relative z-10">
                <h3 className="text-slate-500 text-sm font-semibold uppercase tracking-wider mb-1">{title}</h3>
                <p className="text-3xl font-display font-bold text-slate-900">{value}</p>
            </div>
        </div>
    );

    return (
        <div className="space-y-8 animate-fade-in-up pb-12">
            <div className="flex flex-col md:flex-row justify-between items-end md:items-center">
                <div>
                    <h1 className="text-3xl font-display font-bold text-slate-900">Executive Dashboard</h1>
                    <p className="text-slate-500 mt-1">Real-time overview of your cloud infrastructure performance</p>
                </div>
                <div className="flex items-center space-x-2 text-sm text-slate-500 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm mt-4 md:mt-0">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
            </div>

            {/* KPI Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <KPICard
                    title="Total Revenue"
                    value={`₹${kpi.totalRevenue.toLocaleString()}`}
                    icon={DollarSign}
                    colorClass="bg-gradient-to-br from-indigo-500 to-purple-600"
                    trend="up"
                    trendValue="12.5%"
                />
                <KPICard
                    title="Net Profit"
                    value={`₹${kpi.profit.toLocaleString()}`}
                    icon={TrendingUp}
                    colorClass="bg-gradient-to-br from-emerald-400 to-teal-500"
                    trend="up"
                    trendValue="8.2%"
                />
                <KPICard
                    title="Active Customers"
                    value={kpi.totalCustomers.toLocaleString()}
                    icon={Users}
                    colorClass="bg-gradient-to-br from-blue-400 to-cyan-500"
                    trend="up"
                    trendValue="24%"
                />
                <KPICard
                    title="Avg Cloud ROI"
                    value={`${kpi.roiPercentage}%`}
                    icon={Activity}
                    colorClass={`bg-gradient-to-br ${Number(kpi.roiPercentage) >= 25 ? 'from-green-500 to-emerald-600' : 'from-amber-400 to-orange-500'}`}
                    trend={Number(kpi.roiPercentage) >= 25 ? "up" : "down"}
                    trendValue="5%"
                />
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Revenue Prediction Chart */}
                <div className="lg:col-span-2 glass-panel p-6 rounded-2xl">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-slate-900 flex items-center">
                            <TrendingUp className="w-5 h-5 mr-2 text-indigo-500" />
                            Revenue Projection
                        </h3>
                        <div className="flex space-x-2">
                            <span className="flex items-center text-xs text-slate-500">
                                <div className="w-2 h-2 rounded-full bg-indigo-500 mr-2"></div>
                                Projected
                            </span>
                        </div>
                    </div>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={predictions} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'rgba(255, 255, 255, 0.9)',
                                        borderRadius: '0.75rem',
                                        border: 'none',
                                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                                    }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="revenue"
                                    stroke="#6366f1"
                                    strokeWidth={3}
                                    fillOpacity={1}
                                    fill="url(#colorRevenue)"
                                    animationDuration={1500}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Revenue Distribution */}
                <div className="glass-panel p-6 rounded-2xl">
                    <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center">
                        <PieIcon className="w-5 h-5 mr-2 text-indigo-500" />
                        Plan Distribution
                    </h3>
                    <div className="h-64 relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={revenueDistribution}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {revenueDistribution.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                        {/* Center Text */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <span className="text-3xl font-bold text-slate-900">
                                {kpi.totalCustomers}
                            </span>
                            <span className="text-xs text-slate-500 uppercase tracking-wide">Customers</span>
                        </div>
                    </div>

                    <div className="space-y-3 mt-4">
                        {revenueDistribution.map((item, index) => {
                            const total = revenueDistribution.reduce((acc, curr) => acc + curr.value, 0);
                            const percentage = total > 0 ? ((item.value / total) * 100).toFixed(0) : 0;
                            return (
                                <div key={index} className="flex justify-between items-center text-sm">
                                    <div className="flex items-center">
                                        <div className="w-3 h-3 rounded-full mr-3" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                                        <span className="text-slate-600 font-medium">{item.name}</span>
                                    </div>
                                    <span className="font-bold text-slate-900">{percentage}%</span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Recent Activity Table */}
            <div className="glass-panel rounded-2xl overflow-hidden">
                <div className="p-6 border-b border-slate-100">
                    <h3 className="text-lg font-bold text-slate-900">Recent Calculations</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <thead className="bg-slate-50/50">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Date</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Metric</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Users</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Revenue</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Cloud Cost</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">ROI Performance</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {recentActivity && recentActivity.map((activity, idx) => (
                                <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                        {new Date(activity.timestamp).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="flex-shrink-0 h-8 w-8 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-600">
                                                <TrendingUp size={16} />
                                            </div>
                                            <span className="ml-3 text-sm font-medium text-slate-900">Optimization Analysis</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900 font-mono">
                                        {activity.usersCount.toLocaleString()}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-emerald-600 font-mono">
                                        ₹{activity.revenue.toLocaleString()}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 font-mono">
                                        ₹{activity.cloudCost.toLocaleString()}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full ${Number(activity.roiPercentage) >= 25 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                                            }`}>
                                            {activity.roiPercentage}%
                                            {Number(activity.roiPercentage) >= 25 ? <ArrowUpRight className="ml-1 w-3 h-3" /> : <ArrowDownRight className="ml-1 w-3 h-3" />}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
