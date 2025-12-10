import React from "react";

export default function Navbar() {
    return (
        <header className="absolute top-0 left-0 w-full z-50">
            <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
                <div className="font-bold text-white text-2xl">ShipX</div>

                <nav className="hidden md:flex space-x-10 text-white font-medium">
                    <a href="#">Home</a>
                    <a href="#">About</a>
                    <a href="#">Solution</a>
                    <a href="#">Blog</a>
                </nav>
				
				<button className="px-5 py-2 bg-white/10 border border-white/20 text-white rounded-full text-lg font-semibold hover:bg-white/20 transition hidden md:block">
					Get Started →
				</button>
            </div>
        </header>
    );
}
