"use client"
// components/sections/Contact.jsx
import React from 'react';
import Section from '../ui/Section';

/**
 * The Contact section with a form and a temporary alert modal.
 */
const ContactSection = () => {
    // State is used here to manage form input if needed, but for simplicity
    // we use a direct DOM reference for the custom alert.

    const handleSubmit = (e) => {
        e.preventDefault();
        // In a real Next.js app, this would call a serverless API route (/api/contact)
        console.log("Form submitted. This would be handled by a backend service.");
        showAlert("Thank you for your message! I will get back to you shortly.");
        e.target.reset();
    };

    const showAlert = (message) => {
        // Custom modal replacement for alert()
        const modal = document.getElementById('message-modal');
        const modalText = document.getElementById('modal-text');
        if (modal && modalText) {
            modalText.textContent = message;
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            setTimeout(() => {
                modal.classList.remove('flex');
                modal.classList.add('hidden');
            }, 3000);
        }
    }

    return (
        <Section id="contact" title="Get In Touch">
            {/* Custom Modal for Notifications */}
            <div id="message-modal" className="fixed inset-0 bg-black/50 hidden items-center justify-center z-[100] transition-opacity duration-300">
                <div className="bg-gray-700 p-6 rounded-xl shadow-2xl border-2 border-cyan-400 animate-pulse">
                    <p id="modal-text" className="text-white font-semibold text-lg"></p>
                </div>
            </div>

            <div className="max-w-3xl mx-auto">
                <p className="text-gray-400 text-center mb-10 text-lg">
                    Have a project in mind or just want to say hello? I'm always open to new opportunities
                    and collaborations. Send me a message!
                </p>
                <form onSubmit={handleSubmit} className="space-y-6 bg-gray-800 p-8 rounded-xl shadow-2xl border border-gray-700">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                        <input
                            type="text"
                            id="name"
                            required
                            className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:ring-cyan-500 focus:border-cyan-500 transition duration-200"
                        />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                        <input
                            type="email"
                            id="email"
                            required
                            className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:ring-cyan-500 focus:border-cyan-500 transition duration-200"
                        />
                    </div>
                    <div>
                        <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                        <textarea
                            id="message"
                            rows="4"
                            required
                            className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:ring-cyan-500 focus:border-cyan-500 transition duration-200"
                        ></textarea>
                    </div>
                    <div className="text-center">
                        <button
                            type="submit"
                            className="w-full sm:w-auto bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-10 rounded-full shadow-xl transition duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-cyan-500 focus:ring-opacity-50"
                        >
                            Send Message
                        </button>
                    </div>
                </form>
            </div>
        </Section>
    );
};

export default ContactSection;