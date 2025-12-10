import React from "react";

export default function Hero() {
    return (
        <section
            className="h-[90vh] bg-cover bg-center relative flex items-center"
            style={{ backgroundImage: "url('/images/containers.png')" }}
        >
            <div className="absolute inset-0 bg-black/40"></div>

            <div className="relative z-10 max-w-3xl mx-auto text-center px-6">
                <h1 className="text-white text-4xl md:text-6xl font-bold leading-tight">
                    STAY AHEAD <br /> IN SHIPPING AND LOGISTICS
                </h1>

				<div className="flex items-center justify-center space-x-3 gap-4 mt-10">
					<button className="px-8 py-3 bg-gradient-to-r from-[#5B75FF] to-[#8EA1FF] text-white rounded-full text-lg font-semibold shadow-md">
						Contact us →
					</button>

					<button className="px-8 py-3 bg-white/10 border border-white/20 text-white rounded-full text-lg font-semibold hover:bg-white/20 transition">
						Play Video →
					</button>
				</div>

            </div>
        </section>
    );
}
