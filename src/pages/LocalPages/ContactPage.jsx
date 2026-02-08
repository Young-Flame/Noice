import React, { useState } from "react";
import axios from "axios";
import { CheckCircle2, AlertCircle, Loader2, MapPin, Clock, Mail, Phone } from "lucide-react";

const BASE_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:9005";

function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });
    const [status, setStatus] = useState({ type: "", message: "" });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus({ type: "", message: "" });

        try {
            const response = await axios.post(`${BASE_URL}/api/contact`, formData);
            setStatus({ type: "success", message: response.data.message });
            setFormData({ name: "", email: "", subject: "", message: "" });
        } catch (err) {
            setStatus({
                type: "error",
                message: err.response?.data?.message || "Something went wrong. Please try again."
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {/* Contact Form Section */}
            <div className="bg-[#2a2420] py-16 px-4 min-h-screen">
                <div className="max-w-2xl mx-auto bg-[#1a1612] rounded-sm shadow-2xl p-10 border border-[#3d342c]">
                    <div className="border-b border-[#3d342c] pb-6 mb-8">
                        <h1 className="text-4xl font-serif font-bold text-[#e8dcc4] mb-3 tracking-wide">
                            Get In Touch
                        </h1>
                        <p className="text-[#b8a88a] font-light leading-relaxed">
                            We value your inquiries. Share your thoughts with us, and our dedicated team will respond promptly to assist you.
                        </p>
                    </div>

                    {status.message && (
                        <div 
                            className={`mb-6 p-4 rounded-sm flex items-center gap-3 text-sm border ${
                                status.type === "success"
                                    ? "bg-emerald-950/50 text-emerald-300 border-emerald-800/50"
                                    : "bg-red-950/50 text-red-300 border-red-800/50"
                            }`}
                        >
                            {status.type === "success" ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
                            {status.message}
                        </div>
                    )}

                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div>
                            <label className="block text-sm font-serif font-semibold text-[#e8dcc4] mb-3 tracking-wide uppercase">
                                Full Name
                            </label>
                            <input
                                name="name"
                                type="text"
                                placeholder="Enter your full name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full px-5 py-3.5 bg-[#2a2420] border border-[#3d342c] text-[#e8dcc4] placeholder-[#6b5d4f] focus:ring-1 focus:ring-[#8b7355] focus:border-[#8b7355] outline-none transition-all font-light"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-serif font-semibold text-[#e8dcc4] mb-3 tracking-wide uppercase text-xs">
                                Email Address
                            </label>
                            <input
                                name="email"
                                type="email"
                                placeholder="your.email@example.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full px-5 py-3.5 bg-[#2a2420] border border-[#3d342c] text-[#e8dcc4] placeholder-[#6b5d4f] focus:ring-1 focus:ring-[#8b7355] focus:border-[#8b7355] outline-none transition-all font-light"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-serif font-semibold text-[#e8dcc4] mb-3 tracking-wide uppercase text-xs">
                                Subject Matter
                            </label>
                            <select
                                name="subject"
                                id="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                required
                                className="w-full px-5 py-3.5 bg-[#2a2420] border border-[#3d342c] text-[#e8dcc4] focus:ring-1 focus:ring-[#8b7355] focus:border-[#8b7355] outline-none transition-all font-light"
                            >
                                <option value="" className="bg-[#1a1612]">Select your inquiry type</option>
                                <option value="General Inquiry" className="bg-[#1a1612]">General Inquiry</option>
                                <option value="Product Consultation" className="bg-[#1a1612]">Product Consultation</option>
                                <option value="Order Assistance" className="bg-[#1a1612]">Order Assistance</option>
                                <option value="Custom Order" className="bg-[#1a1612]">Custom Order Request</option>
                                <option value="Feedback" className="bg-[#1a1612]">Feedback & Suggestions</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-serif font-semibold text-[#e8dcc4] mb-3 tracking-wide uppercase text-xs">
                                Your Message
                            </label>
                            <textarea
                                rows="5"
                                name="message"
                                placeholder="Share your thoughts or inquiries..."
                                value={formData.message}
                                onChange={handleChange}
                                required
                                className="w-full px-5 py-3.5 bg-[#2a2420] border border-[#3d342c] text-[#e8dcc4] placeholder-[#6b5d4f] focus:ring-1 focus:ring-[#8b7355] focus:border-[#8b7355] outline-none transition-all resize-none font-light leading-relaxed"
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full inline-flex items-center justify-center font-serif font-semibold transition-all duration-300 focus:outline-none bg-[#8b7355] text-[#1a1612] hover:bg-[#a0866b] px-10 py-4 shadow-lg tracking-widest uppercase text-sm border border-[#8b7355] hover:border-[#a0866b] ${
                                loading ? "opacity-70 cursor-not-allowed" : "hover:shadow-xl"
                            }`}
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="animate-spin mr-2" size={20} />
                                    Sending Message...
                                </>
                            ) : (
                                "Submit Inquiry"
                            )}
                        </button>
                    </form>
                </div>
            </div>

            {/* Location Section */}
            <section className="bg-[#1a1612] border-t border-[#3d342c]">
                <div className="max-w-7xl mx-auto py-20 px-4 sm:px-6 lg:py-24 lg:px-8">
                    <div className="max-w-2xl lg:max-w-4xl mx-auto text-center mb-16">
                        <h2 className="text-4xl font-serif font-bold text-[#e8dcc4] tracking-wide">
                            Visit Our Atelier
                        </h2>
                        <div className="mt-2 w-24 h-0.5 bg-[#8b7355] mx-auto"></div>
                        <p className="mt-6 text-lg text-[#b8a88a] font-light leading-relaxed">
                            Experience our curated collection in person. We welcome you to our establishment where craftsmanship meets elegance.
                        </p>
                    </div>

                    <div className="mt-16 lg:mt-20">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            {/* Map */}
                            <div className="rounded-sm overflow-hidden shadow-2xl border border-[#3d342c] h-[500px]">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11672.945750644447!2d-122.42107853750231!3d37.7730507907087!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80858070cc2fbd55%3A0xa71491d736f62d5c!2sGolden%20Gate%20Bridge!5e0!3m2!1sen!2sus!4v1619524992238!5m2!1sen!2sus"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0, filter: 'grayscale(0.3) sepia(0.2)' }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    title="Office Location Map"
                                ></iframe>
                            </div>

                            {/* Contact Information */}
                            <div>
                                <div className="max-w-full mx-auto rounded-sm overflow-hidden bg-[#2a2420] shadow-2xl border border-[#3d342c] h-[500px] flex flex-col">
                                    {/* Address */}
                                    <div className="px-8 py-8 border-b border-[#3d342c]">
                                        <div className="flex items-start gap-4">
                                            <div className="p-3 bg-[#1a1612] rounded-sm border border-[#3d342c]">
                                                <MapPin className="text-[#8b7355]" size={22} />
                                            </div>
                                            <div>
                                                <h3 className="text-lg font-serif font-semibold text-[#e8dcc4] mb-2 tracking-wide uppercase text-sm">
                                                    Location
                                                </h3>
                                                <p className="text-[#b8a88a] font-light leading-relaxed">
                                                    123 Main Street<br />
                                                    San Francisco, CA 94105<br />
                                                    United States
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Hours */}
                                    <div className="px-8 py-8 border-b border-[#3d342c]">
                                        <div className="flex items-start gap-4">
                                            <div className="p-3 bg-[#1a1612] rounded-sm border border-[#3d342c]">
                                                <Clock className="text-[#8b7355]" size={22} />
                                            </div>
                                            <div>
                                                <h3 className="text-lg font-serif font-semibold text-[#e8dcc4] mb-3 tracking-wide uppercase text-sm">
                                                    Opening Hours
                                                </h3>
                                                <div className="space-y-2 text-[#b8a88a] font-light">
                                                    <p className="flex justify-between gap-8">
                                                        <span>Monday – Friday</span>
                                                        <span className="text-[#8b7355]">9:00 AM – 5:00 PM</span>
                                                    </p>
                                                    <p className="flex justify-between gap-8">
                                                        <span>Saturday</span>
                                                        <span className="text-[#8b7355]">10:00 AM – 4:00 PM</span>
                                                    </p>
                                                    <p className="flex justify-between gap-8">
                                                        <span>Sunday</span>
                                                        <span className="text-[#6b5d4f]">Closed</span>
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Contact */}
                                    <div className="px-8 py-8 flex-1">
                                        <div className="flex items-start gap-4">
                                            <div className="p-3 bg-[#1a1612] rounded-sm border border-[#3d342c]">
                                                <Mail className="text-[#8b7355]" size={22} />
                                            </div>
                                            <div className="space-y-2">
                                                <h3 className="text-lg font-serif font-semibold text-[#e8dcc4] mb-3 tracking-wide uppercase text-sm">
                                                    Contact Information
                                                </h3>
                                                <div className="space-y-3 text-[#b8a88a] font-light">
                                                    <p className="flex items-center gap-3">
                                                        <Mail size={16} className="text-[#8b7355]" />
                                                        <a href="mailto:inquiries@atelier.com" className="hover:text-[#e8dcc4] transition-colors">
                                                            inquiries@atelier.com
                                                        </a>
                                                    </p>
                                                    <p className="flex items-center gap-3">
                                                        <Phone size={16} className="text-[#8b7355]" />
                                                        <a href="tel:+12349434993" className="hover:text-[#e8dcc4] transition-colors">
                                                            +1 (234) 943-4993
                                                        </a>
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default ContactPage;