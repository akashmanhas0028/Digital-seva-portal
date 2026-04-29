import React from "react";
import { Link } from "react-router-dom";

const Signup = () => {
  return (
    <div className="min-h-[calc(100vh-90px)] flex items-center justify-center py-10 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-3xl rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/40">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-700">
                New account
              </p>
              <h1 className="mt-3 text-3xl font-semibold text-slate-900">
                Register for Digital Seva
              </h1>
              <p className="mt-3 text-slate-600">
                Create a secure account to apply for services, save drafts, and follow government form updates.
              </p>
            </div>
            <form className="space-y-5">
              <label className="block text-sm font-medium text-slate-800">
                Full name
                <input
                  type="text"
                  className="mt-2 block w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
                  placeholder="Enter your full name"
                />
              </label>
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
                  placeholder="Create a password"
                />
              </label>
              <label className="block text-sm font-medium text-slate-800">
                Confirm password
                <input
                  type="password"
                  className="mt-2 block w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
                  placeholder="Confirm your password"
                />
              </label>
              <button className="w-full rounded-full bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-sky-700">
                Create account
              </button>
            </form>
            <p className="text-sm text-slate-600">
              Already registered? <Link to="/login" className="font-semibold text-sky-700 hover:text-sky-900">Log in here</Link>
            </p>
          </div>
          <div className="rounded-[1.75rem] bg-gradient-to-br from-slate-900 via-cyan-700 to-sky-600 p-8 text-white shadow-2xl shadow-cyan-500/20">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">Digital Seva</p>
            <h2 className="mt-4 text-2xl font-semibold">Citizen-focused digital services</h2>
            <p className="mt-4 leading-7 text-slate-100/90">
              Register once, access government application support, follow policy updates, and submit forms with confidence.
            </p>
            <div className="mt-6 space-y-4 text-sm text-slate-100/80">
              <p className="rounded-3xl bg-white/10 px-4 py-3">Quick account creation</p>
              <p className="rounded-3xl bg-white/10 px-4 py-3">Policy-aware process</p>
              <p className="rounded-3xl bg-white/10 px-4 py-3">Mobile friendly layout</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
