import { Instagram, Linkedin } from 'lucide-react';
import { useState } from 'react';

export default function Footer() {
    const [email, setEmail] = useState('');

    const handleSubmit = (e: any) => {
        e.preventDefault();
        console.log('Email submitted:', email);
        setEmail('');
    };

    return (
        <footer className="bg-[#F5F5F7] px-6 py-16">
            <div className="mx-auto max-w-7xl">
                {/* Top Section with Logo and Social Icons */}
                <div className="mb-20 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        {/* Logo */}
                        <div className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[#6366F1]">
                                <div className="grid h-5 w-5 grid-cols-2 gap-0.5">
                                    <div className="rounded-sm bg-white"></div>
                                    <div className="rounded-sm bg-white"></div>
                                    <div className="rounded-sm bg-white"></div>
                                    <div className="rounded-sm bg-white"></div>
                                </div>
                            </div>
                            <span className="text-2xl font-semibold text-[#1F2937]">
                                ShipX
                            </span>
                        </div>

                        {/* Social Icons and Copyright */}
                        <div className="flex items-center gap-6">
                            {/* X/Twitter Icon */}
                            <a
                                href="#"
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 transition hover:border-gray-400"
                                aria-label="X"
                            >
                                <svg
                                    width="16"
                                    height="16"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    className="text-[#1F2937]"
                                >
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                </svg>
                            </a>

                            {/* Instagram Icon */}
                            <a
                                href="#"
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 transition hover:border-gray-400"
                                aria-label="Instagram"
                            >
                                <Instagram
                                    size={18}
                                    className="text-[#1F2937]"
                                />
                            </a>

                            {/* LinkedIn Icon */}
                            <a
                                href="#"
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 transition hover:border-gray-400"
                                aria-label="LinkedIn"
                            >
                                <Linkedin
                                    size={18}
                                    className="text-[#1F2937]"
                                />
                            </a>
                        </div>
                    </div>

                    {/* Copyright */}
                    <span className="ml-4 text-sm text-[#6B7280]">
                        ©2025 ShipX. All Rights Reserved.
                    </span>
                </div>

                {/* Divider Line */}
                <div className="mb-16 border-t border-gray-300"></div>

                {/* Bottom Section - 4 Columns */}
                <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
                    {/* Column 1: Newsletter */}
                    <div>
                        <h3 className="mb-6 text-base font-medium text-[#1F2937]">
                            Subscribe to Chainex
                        </h3>
                        <form onSubmit={handleSubmit} className="relative">
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your Email"
                                className="w-full rounded-full border border-gray-300 px-4 py-3 pr-24 text-sm transition focus:border-[#6366F1] focus:outline-none"
                                required
                            />
                            <button
                                type="submit"
                                className="absolute top-1 right-1 bottom-1 rounded-full bg-[#6366F1] px-6 text-sm font-medium text-white transition hover:bg-[#5558E3]"
                            >
                                Sign up
                            </button>
                        </form>
                    </div>

                    {/* Column 2: Explore */}
                    <div>
                        <h3 className="mb-6 text-base font-medium text-[#1F2937]">
                            Explore
                        </h3>
                        <ul className="space-y-3">
                            <li>
                                <a
                                    href="#"
                                    className="text-sm text-[#6B7280] transition hover:text-[#1F2937]"
                                >
                                    Home
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="text-sm text-[#6B7280] transition hover:text-[#1F2937]"
                                >
                                    About Us
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="text-sm text-[#6B7280] transition hover:text-[#1F2937]"
                                >
                                    Solutions
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="text-sm text-[#6B7280] transition hover:text-[#1F2937]"
                                >
                                    Blog
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Column 3: Solutions */}
                    <div>
                        <h3 className="mb-6 text-base font-medium text-[#1F2937]">
                            Solutions
                        </h3>
                        <ul className="space-y-3">
                            <li>
                                <a
                                    href="#"
                                    className="text-sm text-[#6B7280] transition hover:text-[#1F2937]"
                                >
                                    Freight Management
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="text-sm text-[#6B7280] transition hover:text-[#1F2937]"
                                >
                                    Order Tracking
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="text-sm text-[#6B7280] transition hover:text-[#1F2937]"
                                >
                                    Carrier Integration
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="text-sm text-[#6B7280] transition hover:text-[#1F2937]"
                                >
                                    Analytics Dashboard
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Column 4: Resources */}
                    <div>
                        <h3 className="mb-6 text-base font-medium text-[#1F2937]">
                            Resources
                        </h3>
                        <ul className="space-y-3">
                            <li>
                                <a
                                    href="#"
                                    className="text-sm text-[#6B7280] transition hover:text-[#1F2937]"
                                >
                                    Help Center
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="text-sm text-[#6B7280] transition hover:text-[#1F2937]"
                                >
                                    FAQs
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="text-sm text-[#6B7280] transition hover:text-[#1F2937]"
                                >
                                    Terms of Service
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="text-sm text-[#6B7280] transition hover:text-[#1F2937]"
                                >
                                    Privacy Policy
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    );
}
