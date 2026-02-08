import { NavLink } from "react-router-dom";

export default function ErrorPage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white rounded-2xl shadow-2xl p-8 text-center">
                <h1 className="text-6xl font-bold text-gray-800">404</h1>
                <p className="mt-4 text-xl text-gray-600">Oops! The page you're looking for doesn't exist.</p>
                <NavLink to="/" className="mt-8 inline-block text-white font-bold rounded-full px-10 py-4 shadow-lg transform transition hover:scale-102 bg-[linear-gradient(90deg,rgba(75,85,99,1)_0%,rgba(55,65,81,1)_100%)] shadow-[0_8px_28px_rgba(15,23,42,0.28)]">
                    Go Back Home
                </NavLink>
            </div>
        </div>
    )
}