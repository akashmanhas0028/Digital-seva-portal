import React from "react";
import { Link } from "react-router-dom";

const Login = () => {
  return (
    <div className="min-h-[calc(100vh-90px)] flex items-center justify-center py-10 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-3xl rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/40">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-700">
                Login Portal
              </p>
              <h1 className="mt-3 text-3xl font-semibold text-slate-900">
                Access your Digital Seva account
              </h1>
              <p className="mt-3 text-slate-600">
                Sign in to continue your application, track submissions, and view alerts.
              </p>
            </div>
            <form className="space-y-5">
              <label className="block text-sm font-medium text-slate-800">
                Email address
                <input
                  type="email"
                  className="mt-2 block w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
                  placeholder="you@example.com"
                />
              </label>
              <label className="block text-sm font-medium text-slate-800">
                Password
                <input
                  type="password"
                  className="mt-2 block w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
                  placeholder="Enter your password"
                />
              </label>
              <button className="w-full rounded-full bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-sky-700">
                Login
              </button>
            </form>
            <p className="text-sm text-slate-600">
              New user? <Link to="/signup" className="font-semibold text-sky-700 hover:text-sky-900">Create an account</Link>
            </p>
          </div>
          <div className="rounded-[1.75rem] bg-gradient-to-br from-cyan-500 to-slate-900 p-8 text-white shadow-2xl shadow-cyan-500/20">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-100">Digital Seva</p>
            <h2 className="mt-4 text-2xl font-semibold">Secure citizen access</h2>
            <p className="mt-4 leading-7 text-slate-100/90">
              Use one secure login to track your form status, receive policy updates, and manage government service requests.
            </p>
            <div className="mt-6 space-y-4 text-sm text-slate-100/80">
              <p className="rounded-3xl bg-white/10 px-4 py-3">Safe document uploads</p>
              <p className="rounded-3xl bg-white/10 px-4 py-3">Policy-aligned access</p>
              <p className="rounded-3xl bg-white/10 px-4 py-3">Responsive on any device</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
