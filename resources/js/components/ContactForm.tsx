import React, { useState, useEffect } from 'react';
import { useForm } from '@inertiajs/react';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';

const route = (window as any).route;

export default function ContactForm() {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    const { data, setData, post, processing, errors, reset, wasSuccessful, setError, clearErrors } = useForm({
        full_name: '',
        bussiness_name: '',
        email: '',
        phone_no: '',
        file: null as File | null,
        msg: '',
    });

    // Auto-hide success message after 5 seconds
    useEffect(() => {
        if (wasSuccessful) {
            const timer = setTimeout(() => {
                reset();
                setSelectedFile(null);
                clearErrors();
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [wasSuccessful, reset, clearErrors]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setData('file', file);
            setSelectedFile(file);
            clearErrors('file'); // Clear error when new file selected
        }
    };

    const removeFile = () => {
        setData('file', null);
        setSelectedFile(null);
        setError('file', ''); // Clear any previous error
        const fileInput = document.getElementById('file-upload') as HTMLInputElement;
        if (fileInput) fileInput.value = '';
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Clear previous success state on new submit
        if (wasSuccessful) {
            reset();
            setSelectedFile(null);
        }

        post(route('contacts.store'), {
            forceFormData: true, // Required for file uploads
            preserveScroll: true, // Keeps scroll position
            onSuccess: () => {
                // Optional: you can show a flash message via Laravel session
                // Or just rely on wasSuccessful (which comes from redirect with `with('success', ...)`)
            },
            onError: () => {
                // Optional: scroll to first error
                const firstError = document.querySelector('.text-red-400');
                firstError?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            },
        });
    };

    return (
        <section className="bg-[#0C1535] py-24 text-white">
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 px-6">
                <div>
                    <img
                        src="/images/map.png"
                        className="w-full rounded-xl shadow-lg"
                        alt="Map"
                    />
                </div>

                <div className="space-y-6">
                    {/* Success Message */}
                    {wasSuccessful && (
                        <div className="p-4 bg-green-900/30 border border-green-500/50 rounded-lg flex items-start gap-3 animate-pulse">
                            <CheckCircle2 className="text-green-400 mt-0.5 flex-shrink-0" size={20} />
                            <div>
                                <h3 className="text-green-300 font-medium">Thank You!</h3>
                                <p className="text-green-200 text-sm">
                                    Your message has been sent successfully. We'll get back to you soon!
                                </p>
                            </div>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            {/* Full Name */}
                            <div>
                                <input
                                    type="text"
                                    value={data.full_name}
                                    onChange={(e) => setData('full_name', e.target.value)}
                                    className={`w-full px-4 py-3 rounded bg-[#111A3D] border ${
                                        errors.full_name ? 'border-red-500' : 'border-gray-700'
                                    } text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition`}
                                    placeholder="Full Name"
                                />
                                {errors.full_name && (
                                    <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                                        <AlertCircle size={12} /> {errors.full_name}
                                    </p>
                                )}
                            </div>

                            {/* Business Name */}
                            <div>
                                <input
                                    type="text"
                                    value={data.bussiness_name}
                                    onChange={(e) => setData('bussiness_name', e.target.value)}
                                    className={`w-full px-4 py-3 rounded bg-[#111A3D] border ${
                                        errors.bussiness_name ? 'border-red-500' : 'border-gray-700'
                                    } text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition`}
                                    placeholder="Business Name"
                                />
                                {errors.bussiness_name && (
                                    <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                                        <AlertCircle size={12} /> {errors.bussiness_name}
                                    </p>
                                )}
                            </div>

                            {/* Email */}
                            <div>
                                <input
                                    type="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    className={`w-full px-4 py-3 rounded bg-[#111A3D] border ${
                                        errors.email ? 'border-red-500' : 'border-gray-700'
                                    } text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition`}
                                    placeholder="Email"
                                />
                                {errors.email && (
                                    <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                                        <AlertCircle size={12} /> {errors.email}
                                    </p>
                                )}
                            </div>

                            {/* Phone Number */}
                            <div>
                                <input
                                    type="tel"
                                    value={data.phone_no}
                                    onChange={(e) => setData('phone_no', e.target.value)}
                                    className={`w-full px-4 py-3 rounded bg-[#111A3D] border ${
                                        errors.phone_no ? 'border-red-500' : 'border-gray-700'
                                    } text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition`}
                                    placeholder="Phone Number"
                                />
                                {errors.phone_no && (
                                    <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                                        <AlertCircle size={12} /> {errors.phone_no}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* File Upload */}
                        <div>
                            {!selectedFile ? (
                                <input
                                    id="file-upload"
                                    type="file"
                                    onChange={handleFileChange}
                                    className={`w-full px-4 py-3 rounded bg-[#111A3D] border ${
                                        errors.file ? 'border-red-500' : 'border-gray-700'
                                    } text-gray-400 focus:outline-none focus:border-green-500 transition file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-green-500 file:text-white hover:file:bg-green-600 file:cursor-pointer`}
                                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                                />
                            ) : (
                                <div className="flex items-center justify-between px-4 py-3 bg-[#111A3D] border border-green-500/50 rounded">
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-white truncate">{selectedFile.name}</p>
                                        <p className="text-xs text-gray-400">
                                            {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={removeFile}
                                        className="text-red-400 hover:text-red-300 transition ml-3"
                                    >
                                        <X size={20} />
                                    </button>
                                </div>
                            )}
                            {errors.file && (
                                <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                                    <AlertCircle size={12} /> {errors.file}
                                </p>
                            )}
                        </div>

                        {/* Message */}
                        <div>
                            <textarea
                                value={data.msg}
                                onChange={(e) => setData('msg', e.target.value)}
                                className={`w-full px-4 py-3 rounded bg-[#111A3D] border ${
                                    errors.msg ? 'border-red-500' : 'border-gray-700'
                                } text-white placeholder-gray-400 h-32 resize-none focus:outline-none focus:border-green-500 transition`}
                                placeholder="Your Message"
                            />
                            {errors.msg && (
                                <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                                    <AlertCircle size={12} /> {errors.msg}
                                </p>
                            )}
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={processing}
                            className="bg-green-500 px-6 py-3 rounded-lg font-semibold hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center gap-2"
                        >
                            {processing ? (
                                <>
                                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                    </svg>
                                    Submitting...
                                </>
                            ) : (
                                'Send Message'
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}