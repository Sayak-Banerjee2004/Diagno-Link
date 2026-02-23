import React from "react";

const NotFound: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center h-screen bg-white text-gray-900 text-center">
            <h1 className="text-9xl font-extrabold text-red-500 animate-pulse">404</h1>
            <p className="text-xl mt-4">Oops! The page you are looking for doesn’t exist.</p>
            <a
                href="/"
                className="mt-6 px-6 py-3 bg-red-600 hover:bg-red-500 text-white font-bold rounded-lg transition duration-300"
            >
                Go Back Home
            </a>
        </div>
    );
};

export default NotFound;