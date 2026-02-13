import React from 'react';
import { BarChart3, Github, Twitter, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-slate-200 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-1">
                        <Link to="/" className="flex items-center space-x-2 font-bold text-xl text-indigo-600 mb-4">
                            <BarChart3 className="w-8 h-8" />
                            <span>Cloud ROI</span>
                        </Link>
                        <p className="text-slate-500 text-sm leading-relaxed">
                            Optimize your cloud infrastructure costs with AI-driven insights and actionable recommendations.
                        </p>
                        <div className="flex space-x-4 mt-6">
                            <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors">
                                <Github className="w-5 h-5" />
                            </a>
                            <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="text-slate-400 hover:text-blue-700 transition-colors">
                                <Linkedin className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-slate-900 mb-4">Product</h4>
                        <ul className="space-y-2 text-sm text-slate-600">
                            <li><Link to="/features" className="hover:text-indigo-600 transition-colors">Features</Link></li>
                            <li><Link to="/pricing" className="hover:text-indigo-600 transition-colors">Pricing</Link></li>
                            <li><Link to="/calculator" className="hover:text-indigo-600 transition-colors">ROI Calculator</Link></li>
                            <li><Link to="/api" className="hover:text-indigo-600 transition-colors">API</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-slate-900 mb-4">Resources</h4>
                        <ul className="space-y-2 text-sm text-slate-600">
                            <li><Link to="/docs" className="hover:text-indigo-600 transition-colors">Documentation</Link></li>
                            <li><Link to="/blog" className="hover:text-indigo-600 transition-colors">Blog</Link></li>
                            <li><Link to="/case-studies" className="hover:text-indigo-600 transition-colors">Case Studies</Link></li>
                            <li><Link to="/help" className="hover:text-indigo-600 transition-colors">Help Center</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-slate-900 mb-4">Company</h4>
                        <ul className="space-y-2 text-sm text-slate-600">
                            <li><Link to="/about" className="hover:text-indigo-600 transition-colors">About Us</Link></li>
                            <li><Link to="/careers" className="hover:text-indigo-600 transition-colors">Careers</Link></li>
                            <li><Link to="/legal" className="hover:text-indigo-600 transition-colors">Privacy Policy</Link></li>
                            <li><Link to="/contact" className="hover:text-indigo-600 transition-colors">Contact</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-slate-200 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-slate-400 text-sm">© 2024 Cloud ROI Optimizer. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <span className="flex items-center text-sm text-slate-500">
                            <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div>
                            Systems Operational
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
