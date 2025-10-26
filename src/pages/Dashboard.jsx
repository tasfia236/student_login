import React, { useEffect, useState } from "react";
import { getProfile, clearToken } from "../api/api";

export default function Dashboard({ onLogout }) {
    const [profile, setProfile] = useState(null);
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(true);

    useEffect(() => {
        async function fetchProfileData() {
            setBusy(true);
            setError("");
            try {
                const data = await getProfile();
                setProfile(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setBusy(false);
            }
        }
        fetchProfileData();
    }, []);

    const handleLogout = () => {
        clearToken();
        onLogout();
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white p-6 flex items-center justify-center">
            <div className="w-full max-w-4xl bg-white rounded-2xl shadow-lg grid md:grid-cols-2 overflow-hidden">
                <aside className="p-8 bg-gradient-to-br from-indigo-600 to-purple-600 text-white flex flex-col">
                    <h2 className="text-2xl font-semibold">Premier University</h2>
                    <p className="mt-2 opacity-90">Student Dashboard</p>
                    <div className="mt-auto">
                        <button
                            onClick={handleLogout}
                            className="mt-6 px-4 py-2 bg-red-50 text-red-700 rounded"
                        >
                            Logout
                        </button>
                    </div>
                </aside>
                <main className="p-8">
                    <h3 className="text-lg font-semibold">Profile</h3>
                    {busy ? (
                        <div className="mt-4">Loading...</div>
                    ) : error ? (
                        <div className="text-red-600 mt-4">{error}</div>
                    ) : (
                        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="p-4 border rounded">
                                <div className="text-xs text-slate-400">Name</div>
                                <div className="mt-1 font-semibold">{profile.name}</div>
                            </div>
                            <div className="p-4 border rounded">
                                <div className="text-xs text-slate-400">Program</div>
                                <div className="mt-1">{profile.program}</div>
                            </div>
                            <div className="p-4 border rounded">
                                <div className="text-xs text-slate-400">Session</div>
                                <div className="mt-1">{profile.session}</div>
                            </div>
                            <div className="p-4 border rounded">
                                <div className="text-xs text-slate-400">Username</div>
                                <div className="mt-1">{profile.username}</div>
                            </div>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}
