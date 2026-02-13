import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen bg-mesh text-slate-900 flex flex-col font-sans">
            <Navbar />
            <main className="flex-grow pt-24 px-4 sm:px-6 lg:px-8 relative z-10">
                {children}
            </main>
            <Footer />
        </div>
    );
};

export default Layout;
