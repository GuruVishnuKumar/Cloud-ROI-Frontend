import React, { useState, useEffect } from 'react';
import { Check, Info, TrendingUp, Zap, Shield, HelpCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Pricing = () => {
    const [users, setUsers] = useState(150);
    const [isAnnual, setIsAnnual] = useState(true);
    const [cloudSpend, setCloudSpend] = useState(users * 12); // Approximate cloud spend per user

    // Update cloud spend when users change
    useEffect(() => {
        setCloudSpend(users * 15); // Avg $15/user/month cloud spend
    }, [users]);

    const calculateSavings = () => {
        // Assume 25% savings with our tool
        return Math.round(cloudSpend * 0.25);
    };

    const getRecommendedPlan = () => {
        if (users <= 500) return 'Starter';
        if (users <= 2500) return 'Professional';
        return 'Enterprise';
    };

    const plans = [
        {
            name: 'Starter',
            monthlyPrice: 29,
            annualPrice: 24,
            userLimit: 500,
            features: [
                'Up to 500 users',
                'Basic Resource Analytics',
                'Daily Cost Reports',
                'Email Support',
                '1 User Seat'
            ],
            color: 'blue'
        },
        {
            name: 'Professional',
            monthlyPrice: 99,
            annualPrice: 79,
            userLimit: 2500,
            features: [
                'Up to 2,500 users',
                'Advanced Anomaly Detection',
                'Real-time Alerts',
                'Priority Support',
                '5 User Seats',
                'Custom Export'
            ],
            recommended: true,
            color: 'indigo'
        },
        {
            name: 'Enterprise',
            monthlyPrice: 299,
            annualPrice: 249,
            userLimit: 10000,
            features: [
                'Unlimited users',
                'Full AI Forecasting',
                'Dedicated Account Manager',
                'SSO & Audit Logs',
                'Unlimited Seats',
                'Custom Integration'
            ],
            color: 'slate'
        }
    ];

    const currentPlan = plans.find(p => p.name === getRecommendedPlan());
    const planCost = isAnnual ? currentPlan.annualPrice : currentPlan.monthlyPrice;
    const savings = calculateSavings();
    const roi = Math.round(((savings - planCost) / planCost) * 100);

    return (
        <div className="max-w-7xl mx-auto px-4 py-8 animate-fade-in-up">
            {/* Header Section */}
            <div className="text-center mb-16">
                <span className="inline-block py-1 px-3 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold tracking-wider uppercase mb-4">
                    Simple, Transparent Pricing
                </span>
                <h1 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">
                    Invest in Efficiency, <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-500">Get Paid in ROI</span>
                </h1>
                <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
                    Stop overpaying for cloud infrastructure. Our tool typically pays for itself in the first week of optimization.
                </p>
            </div>

            {/* Interactive Slider & ROI Calculator */}
            <div className="glass-panel border-indigo-100 p-8 mb-16 max-w-5xl mx-auto transform transition-all hover:shadow-2xl rounded-3xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 opacity-5 rounded-full filter blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
                    <div>
                        <div className="flex items-center space-x-2 text-indigo-600 font-bold mb-4 uppercase text-xs tracking-wider">
                            <Zap className="w-4 h-4" />
                            <span>Interactive Savings Estimator</span>
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-2">Estimate Your Usage</h3>
                        <p className="text-slate-500 mb-8">Drag the slider to see how your potential savings grow as you scale.</p>

                        <div className="mb-2 flex justify-between items-end">
                            <span className="text-4xl font-display font-bold text-slate-900">{users.toLocaleString()}</span>
                            <span className="text-slate-500 mb-1.5 font-medium">Active Users</span>
                        </div>
                        <input
                            type="range"
                            min="50"
                            max="5000"
                            step="50"
                            value={users}
                            onChange={(e) => setUsers(parseInt(e.target.value))}
                            className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600 hover:accent-indigo-700 transition-all"
                        />
                        <div className="flex justify-between text-xs text-slate-400 mt-3 font-medium">
                            <span>50 Users</span>
                            <span>5,000+ Users</span>
                        </div>

                        <div className="mt-8 p-4 bg-slate-50 rounded-xl border border-slate-100">
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-sm font-semibold text-slate-600">Est. Monthly Cloud Spend</span>
                                <div className="flex items-center text-slate-900 font-mono font-bold">
                                    <span className="text-slate-400 mr-1">$</span>
                                    <input
                                        type="number"
                                        value={cloudSpend}
                                        onChange={(e) => setCloudSpend(parseInt(e.target.value))}
                                        className="bg-transparent w-20 text-right outline-none focus:border-b border-indigo-300"
                                    />
                                </div>
                            </div>
                            <p className="text-xs text-slate-400 text-right">*Editable field based on avg $15/user</p>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl p-8 text-white relative overflow-hidden shadow-xl">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <TrendingUp size={120} />
                        </div>
                        <h3 className="text-lg font-semibold text-indigo-100 mb-1">Your Projected ROI</h3>
                        <div className="flex items-baseline mb-8">
                            <span className="text-6xl font-display font-bold">{roi}%</span>
                            <span className="ml-2 text-indigo-200 font-medium">return</span>
                        </div>

                        <div className="space-y-4">
                            <div className="flex justify-between items-center border-b border-white/10 pb-3">
                                <span className="text-indigo-100">Monthly Savings</span>
                                <span className="font-bold text-2xl">${savings.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between items-center border-b border-white/10 pb-3">
                                <span className="text-indigo-100">Cost of Tool ({currentPlan.name})</span>
                                <span className="font-medium text-white/80">-${planCost}</span>
                            </div>
                            <div className="flex justify-between items-center pt-2">
                                <span className="font-bold text-white">Net Profit</span>
                                <span className="font-bold text-3xl text-emerald-300">+${(savings - planCost).toLocaleString()}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Billing Toggle */}
            <div className="flex justify-center items-center mb-16">
                <span className={`text-sm font-bold mr-4 ${!isAnnual ? 'text-slate-900' : 'text-slate-400'}`}>Monthly Billing</span>
                <button
                    onClick={() => setIsAnnual(!isAnnual)}
                    className={`relative w-16 h-9 rounded-full transition-colors duration-300 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 ${isAnnual ? 'bg-indigo-600' : 'bg-slate-300'}`}
                >
                    <div className={`absolute left-1 top-1 bg-white w-7 h-7 rounded-full shadow-md transform transition-transform duration-300 ${isAnnual ? 'translate-x-7' : 'translate-x-0'}`}></div>
                </button>
                <span className={`text-sm font-bold ml-4 ${isAnnual ? 'text-slate-900' : 'text-slate-400'}`}>
                    Annual Billing <span className="ml-2 text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-bold uppercase tracking-wide">Save 20%</span>
                </span>
            </div>

            {/* Plans Grid */}
            <div className="grid md:grid-cols-3 gap-8 mb-24 max-w-6xl mx-auto">
                {plans.map((plan) => {
                    const isRecommended = plan.name === getRecommendedPlan();
                    return (
                        <div
                            key={plan.name}
                            className={`relative bg-white rounded-3xl transition-all duration-300 flex flex-col ${isRecommended
                                ? 'shadow-2xl shadow-indigo-500/20 ring-4 ring-indigo-500/10 scale-105 z-10'
                                : 'shadow-xl border border-slate-100 hover:shadow-2xl hover:-translate-y-2'
                                }`}
                        >
                            {plan.recommended && (
                                <div className="absolute top-0 right-0 bg-gradient-to-bl from-indigo-500 to-violet-600 text-white text-[10px] font-bold px-4 py-1.5 rounded-bl-xl rounded-tr-2xl tracking-widest uppercase">
                                    Most Popular
                                </div>
                            )}
                            {isRecommended && !plan.recommended && (
                                <div className="absolute top-0 inset-x-0 bg-emerald-500 text-white text-center text-[10px] font-bold py-1.5 rounded-t-2xl tracking-widest uppercase">
                                    Recommended For You
                                </div>
                            )}

                            <div className="p-8 flex-1">
                                <h3 className={`text-xl font-display font-bold mb-2 text-slate-900`}>{plan.name}</h3>
                                <p className="text-slate-500 text-sm mb-6 h-10 leading-relaxed">{plan.name === 'Starter' ? 'Perfect for small teams just getting started.' : plan.name === 'Professional' ? 'Advanced tools for growing businesses.' : 'Full monitoring power for large organizations.'}</p>

                                <div className="flex items-baseline mb-8">
                                    <span className="text-5xl font-display font-bold text-slate-900">${isAnnual ? plan.annualPrice : plan.monthlyPrice}</span>
                                    <span className="text-slate-400 ml-2 font-medium">/mo</span>
                                </div>

                                <ul className="space-y-4 mb-8">
                                    {plan.features.map((feature, idx) => (
                                        <li key={idx} className="flex items-start">
                                            <div className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center mt-0.5 mr-3">
                                                <Check className="w-3 h-3 text-emerald-600" strokeWidth={3} />
                                            </div>
                                            <span className="text-slate-600 text-sm font-medium">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="p-8 pt-0 mt-auto">
                                <Link to="/calculator">
                                    <button className={`w-full py-4 rounded-xl font-bold transition-all flex items-center justify-center group ${isRecommended
                                        ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-500/30'
                                        : 'bg-slate-50 text-slate-900 hover:bg-slate-100 border border-slate-200'
                                        }`}>
                                        {isRecommended ? 'Start Free Trial' : 'Choose ' + plan.name}
                                        {isRecommended && <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                                    </button>
                                </Link>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Trust/FAQ Section */}
            <div className="grid md:grid-cols-2 gap-12 glass-panel p-12 rounded-3xl">
                <div>
                    <h3 className="text-2xl font-display font-bold text-slate-900 mb-8">Frequently Asked Questions</h3>
                    <div className="space-y-8">
                        <div>
                            <h4 className="font-bold text-slate-800 flex items-center mb-2">
                                <HelpCircle className="w-5 h-5 text-indigo-500 mr-2" />
                                Can I switch plans later?
                            </h4>
                            <p className="text-slate-600 text-sm pl-7 leading-relaxed">Yes, you can upgrade or downgrade at any time. Prorated credits will be applied to your account immediately.</p>
                        </div>
                        <div>
                            <h4 className="font-bold text-slate-800 flex items-center mb-2">
                                <HelpCircle className="w-5 h-5 text-indigo-500 mr-2" />
                                How accurate are the savings?
                            </h4>
                            <p className="text-slate-600 text-sm pl-7 leading-relaxed">Our typical customer sees 20-30% reduction in cloud spend within the first 30 days of implementation, often paying for the annual subscription in the first month.</p>
                        </div>
                    </div>
                </div>
                <div>
                    <h3 className="text-2xl font-display font-bold text-slate-900 mb-8">Why Choose Us?</h3>
                    <div className="grid gap-6">
                        <div className="flex items-start p-4 bg-white/50 rounded-2xl border border-white/50 shadow-sm">
                            <div className="p-3 bg-indigo-50 rounded-xl mr-4 text-indigo-600">
                                <Shield className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 mb-1">Enterprise Security</h4>
                                <p className="text-slate-600 text-sm">SOC2 Type II certified, GDPR compliant, and end-to-end encryption for all your data.</p>
                            </div>
                        </div>
                        <div className="flex items-start p-4 bg-white/50 rounded-2xl border border-white/50 shadow-sm">
                            <div className="p-3 bg-indigo-50 rounded-xl mr-4 text-indigo-600">
                                <Zap className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 mb-1">Instant Setup</h4>
                                <p className="text-slate-600 text-sm">Connect your AWS, Azure, or GCP account in minutes with our read-only agent.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Pricing;
