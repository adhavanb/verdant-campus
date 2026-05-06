import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { GraduationCap, Lock, Mail } from "lucide-react";

export default function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState("admin@jkkmcas.edu");
  const [password, setPassword] = useState("admin123");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    nav("/admin");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-800 p-4">
      <form onSubmit={submit} className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 space-y-6">
        <div className="text-center">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mb-3">
            <GraduationCap className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">JKKMCAS Admin</h1>
          <p className="text-sm text-slate-500 mt-1">Sign in to manage your college website</p>
        </div>
        <div className="space-y-4">
          <div>
            <label className="text-xs font-medium text-slate-700 mb-1 block">Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required
                className="w-full pl-10 pr-3 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-slate-700 mb-1 block">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required
                className="w-full pl-10 pr-3 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
            </div>
          </div>
        </div>
        <button type="submit" className="w-full py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-semibold rounded-lg hover:opacity-95 transition shadow-lg shadow-indigo-500/30">
          Sign In
        </button>
        <p className="text-xs text-center text-slate-400">Frontend demo • Backend (PHP + MySQL) coming soon</p>
      </form>
    </div>
  );
}
