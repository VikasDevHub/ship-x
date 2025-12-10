import React from "react";

const Tracking = () => {
    return (
        <section className="bg-white py-20 px-6">
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">

                {/* Left Text Content */}
                <div>
					<span className="px-4 py-1 text-black rounded-full border border-black/20 text-sm">
                        Tracking
                    </span>

                    <h2 className="text-4xl md:text-5xl font-bold leading-tight mt-3 text-gray-900">
                        Unlock the Full<br />
                        Power of ShipX
                        <br /> Logistics
                    </h2>

                    <p className="text-gray-600 mt-6 leading-relaxed">
                        Seamlessly monitor shipments, analyze patterns, and stay ahead with
                        advanced predictive insights. Track containers, freight, and trucks
                        with real-time AI-driven technology.
                    </p>

                    {/* Buttons */}
                    <div className="flex gap-4 mt-8">
                        <button className="px-4 py-3 bg-gradient-to-r from-[#5B75FF] to-[#8EA1FF] text-white rounded-full text-lg font-semibold shadow-md">
                            Contact us →
                        </button>

                        <button className="px-4 py-3 border border-black/20 text-black rounded-full text-lg font-semibold">
                            Get Started →
                        </button>
                    </div>
                </div>

                {/* Right Image */}
                <div className="flex justify-center">
                    <div className="rounded-3xl overflow-hidden border border-blue-600 shadow-xl w-[340px] md:w-[420px] lg:w-[480px]">
                        <img
                            src="images/hero-person.png"
                            alt="Tracking Feature"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Tracking;
