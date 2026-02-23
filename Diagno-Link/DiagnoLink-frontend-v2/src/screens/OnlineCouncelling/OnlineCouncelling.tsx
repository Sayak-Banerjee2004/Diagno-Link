import React from "react";

const MentalHealthSupport: React.FC = () => {
    return (
        <div className="min-h-screen bg-gray-900 text-gray-200 text-center p-6">
            <header className="bg-gradient-to-r from-gray-800 to-gray-700 text-white py-6 text-3xl font-semibold uppercase tracking-wide">
                Mental Health Support
            </header>
            <div className="max-w-3xl mx-auto bg-gray-800 p-10 rounded-lg shadow-lg mt-8">
                <h2 className="text-purple-400 text-2xl font-semibold">Need to Talk? We're Here for You.</h2>
                <p className="mt-4">Your mental health matters. Get support from professional therapists with just one click.</p>

                {/* Booking Button */}
                <a
                    className="inline-block mt-6 px-6 py-3 bg-gradient-to-r from-pink-500 to-red-500 text-white font-bold rounded-lg transition duration-300 hover:from-red-500 hover:to-pink-500"
                    href="https://calendly.com/your-therapist"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    📅 Book an Appointment
                </a>

                {/* Live Chat Button */}
                <a
                    className="inline-block mt-4 ml-4 px-6 py-3 bg-gradient-to-r from-green-500 to-teal-500 text-white font-bold rounded-lg transition duration-300 hover:from-teal-500 hover:to-green-500"
                    href="https://wa.me/your-number"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    💬 Chat with a Therapist
                </a>

                {/* Video Consultation */}
                <div className="mt-8 bg-gray-700 p-6 rounded-lg shadow-md">
                    <h3 className="text-lg font-semibold text-gray-300">Join a Video Session</h3>
                    <iframe
                        className="w-full h-64 mt-4 rounded-lg"
                        src="https://meet.jit.si/MentalHealthSupport"
                        allow="camera; microphone; fullscreen"
                        title="Mental Health Video Session"
                    ></iframe>
                </div>
            </div>
        </div>
    );
};

export default MentalHealthSupport;
