import React from "react";

const Testimonials = () => {
    return (
        <section className="w-full bg-[#0D113B] py-24 px-6">
            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">

                {/* LEFT SIDE CONTENT */}
                <div className="text-white">
                    <span className="px-4 py-1 rounded-full border border-white/20 text-sm">
                        Testimonial
                    </span>

                    <h2 className="text-5xl md:text-6xl font-bold leading-tight mt-6">
                        What Do Our<br />Clients Say
                    </h2>

                    <p className="text-gray-300 mt-6 max-w-lg leading-relaxed">
                        We make shipping simple with fast booking, real-time tracking,
                        and secure, on-time delivery for every cargo across the globe.
                    </p>

                    {/* BUTTONS */}
                    <div className="flex gap-4 mt-10">
                        <button className="px-8 py-3 bg-gradient-to-r from-[#5B75FF] to-[#8EA1FF] text-white rounded-full text-lg font-semibold shadow-md">
                            Contact us →
                        </button>

                        <button className="px-8 py-3 bg-white/10 border border-white/20 text-white rounded-full text-lg font-semibold hover:bg-white/20 transition">
                            Get Started →
                        </button>
                    </div>
                </div>

                {/* RIGHT SIDE CARDS */}
                <div className="relative">

                    {/* MAIN CARD */}
                    <div className="bg-[#11163F] rounded-3xl p-8 flex gap-8 shadow-xl border border-white/5">
                        
                        {/* LEFT PROFILE BOX */}
                        <div className="w-40 bg-white/5 rounded-2xl p-6 flex flex-col items-center text-center relative overflow-hidden">

                            {/* Background grid effect */}
                            <div className="absolute inset-0 opacity-10 bg-[linear-gradient(0deg,transparent_24%,rgba(255,255,255,.1)_25%,rgba(255,255,255,.1)_26%,transparent_27%,transparent_74%,rgba(255,255,255,.1)_75%,rgba(255,255,255,.1)_76%,transparent_77%),linear-gradient(90deg,transparent_24%,rgba(255,255,255,.1)_25%,rgba(255,255,255,.1)_26%,transparent_27%,transparent_74%,rgba(255,255,255,.1)_75%,rgba(255,255,255,.1)_76%,transparent_77%)] bg-[length:20px_20px]"></div>

                            <img
                                src="/images/kayli.jpg"
                                className="w-16 h-16 rounded-full object-cover mb-4"
                                alt="Profile"
                            />

                            <h4 className="font-semibold text-white">Olivia Jonathan</h4>
                            <p className="text-gray-400 text-sm">CEO at Shipzo</p>

                            <div className="flex items-center gap-2 mt-4 text-gray-300">
                                <span className="text-sm">✔</span>
                                <span className="text-sm">Verified</span>
                            </div>
                        </div>

                        {/* RIGHT REVIEW BOX */}
                        <div className="flex-1 text-white">
                            {/* Stars */}
                            <div className="flex gap-1 mb-4">
                                <span>⭐</span>
                                <span>⭐</span>
                                <span>⭐</span>
                                <span>⭐</span>
                                <span className="opacity-40">⭐</span>
                            </div>

                            <p className="text-gray-300 leading-relaxed text-lg">
                                “Ship X has completely changed the way we manage logistics.
                                The platform is easy to use, and their tracking system keeps us
                                updated at every step.”
                            </p>

                            {/* Location row */}
                            <div className="flex items-center gap-4 mt-6 text-gray-300">
                                <div className="flex items-center gap-1">
                                    <span>📍</span> <span>Mumbai</span>
                                </div>
                                <span>→</span>
                                <div className="flex items-center gap-1">
                                    <span>📍</span> <span>Delhi</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* SECOND CARD (partially visible) */}
                    {/* <div className="absolute top-8 right-[-60px] w-[280px] bg-[#11163F] p-6 rounded-3xl opacity-40 border border-white/5 hidden md:block">
                        <div className="flex items-center gap-4">
                            <img src="/user2.jpg" className="w-12 h-12 rounded-full" />
                            <div>
                                <h4 className="text-white font-semibold">Marie Jane</h4>
                                <p className="text-gray-400 text-sm">CFO at Movix</p>
                            </div>
                        </div>
                        <p className="mt-4 text-gray-300 text-sm">
                            “Great logistics platform with very clean UI.”
                        </p>
                    </div> */}
                </div>

            </div>
        </section>
    );
};

export default Testimonials;
