import React, { useEffect, useState } from "react";
import { getPrograms, loginStudent, saveToken } from "../api/api";

export default function Login({ onLogin }) {
    const [username, setName] = useState("");
    const [password, setPassword] = useState("");
    const [programs, setPrograms] = useState([]);
    const [selectedProgram, setSelectedProgram] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        async function fetchPrograms() {
            try {
                const res = await getPrograms();
                console.log(res)
                setPrograms(Array.isArray(res.data) ? res.data : []);
            } catch (err) {
                console.error(err);
            }
        }
        fetchPrograms();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            const payload = { username, password, programId: selectedProgram, device: "web" };

            const data = await loginStudent(payload);
            if (data.token) {
                saveToken(data.token); // save actual token
            } else {
                throw new Error("Token not received from server");
            }

            console.log(data);
            onLogin();
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-50 to-white p-6">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-2xl font-bold mb-6">Student Login</h2>
                {error && <div className="text-red-600 mb-4">{error}</div>}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium">Name</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setName(e.target.value)}
                            required
                            className="mt-1 w-full border px-3 py-2 rounded-lg"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="mt-1 w-full border px-3 py-2 rounded-lg"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium">Program</label>
                        <select
                            value={selectedProgram}
                            onChange={(e) => setSelectedProgram(e.target.value)}
                            required
                            className="mt-1 w-full border px-3 py-2 rounded-lg"
                        >
                            <option value="">Select a Program</option>
                            {programs.length > 0
                                ? programs.map((p) => (
                                    <option key={p.id} value={p.id}>
                                        {p.program}
                                    </option>
                                ))
                                : <option disabled>Loading programs...</option>}
                        </select>
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-2 bg-indigo-600 text-white rounded-lg mt-4"
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>
            </div>
        </div>
    );
}
