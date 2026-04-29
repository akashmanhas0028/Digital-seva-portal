import { Link } from "react-router-dom";

const Home = () => {
  return (
    <section className="space-y-10 py-10">
      <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-gradient-to-r from-indigo-600 to-cyan-500 p-10 shadow-2xl shadow-cyan-500/10">
        <div className="space-y-6 text-white">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-200">
            Government Services
          </p>
          <h1 className="text-4xl font-semibold sm:text-5xl">
            Digital Seva Portal for modern citizen service requests.
          </h1>
          <p className="max-w-3xl text-cyan-100 sm:text-lg">
            Simplify government forms and applications with a clear digital
            experience inspired by Indian public service portals.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              to="/apply"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition duration-300 hover:shadow-xl hover:scale-[1.02]"
            >
              Start Application
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center justify-center rounded-full border border-white/50 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:border-white hover:bg-white/20"
            >
              Explore Services
            </Link>
            <Link
              to="/recruitment-alerts"
              className="inline-flex items-center justify-center rounded-full border border-white/60 bg-white/15 px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-white/25"
            >
              View Recruitment Alerts
            </Link>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {[
          {
            title: "Multi-step flow",
            detail: "Complete forms step-by-step with helpful guidance.",
            color: "from-sky-500 to-cyan-500",
          },
          {
            title: "Preview and confirm",
            detail: "Check every detail before submission for accuracy.",
            color: "from-emerald-500 to-teal-500",
          },
          {
            title: "Track application",
            detail: "Monitor your status from draft to completion.",
            color: "from-indigo-500 to-violet-500",
          },
        ].map((item) => (
          <article
            key={item.title}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-slate-50 hover:shadow-lg"
          >
            <div
              className={`mb-4 inline-flex rounded-full bg-gradient-to-r ${item.color} px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-white shadow-sm`}
            >
              {item.title}
            </div>
            <p className="text-slate-600">{item.detail}</p>
          </article>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-700">
            Policy Highlights
          </p>
          <h2 className="mt-3 text-2xl font-semibold text-slate-900">
            Latest government policy updates for citizens.
          </h2>
          <p className="mt-4 text-slate-600">
            Access digital services with policy-aligned forms designed for
            transparency, compliance, and ease of submission.
          </p>
          <ul className="mt-6 space-y-4 text-slate-600">
            <li className="rounded-3xl border border-slate-200 bg-slate-50 p-4 shadow-sm transition duration-300 hover:bg-slate-100">
              <strong>e-KYC compliance</strong> for identity documents and
              secure verification.
            </li>
            <li className="rounded-3xl border border-slate-200 bg-slate-50 p-4 shadow-sm transition duration-300 hover:bg-slate-100">
              <strong>Digital signatures</strong> enabled for a faster and safer
              application flow.
            </li>
            <li className="rounded-3xl border border-slate-200 bg-slate-50 p-4 shadow-sm transition duration-300 hover:bg-slate-100">
              <strong>Privacy safeguards</strong> in line with citizen data
              protection policies.
            </li>
          </ul>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-sky-50 p-8 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-700">
              Recruitment alerts
            </p>
            <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">
              live updates
            </span>
          </div>
          <div className="mt-6 space-y-4">
            {[
              {
                label: "Recruitment drive completed",
                detail:
                  "Final results published; candidates can download admit cards and next-step instructions.",
              },
              {
                label: "Admit cards available",
                detail:
                  "Download your admit card and review exam centre details immediately.",
              },
              {
                label: "Policy advisory",
                detail:
                  "New document requirements published for government benefit applications.",
              },
            ].map((item) => (
              <article
                key={item.label}
                className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-lg transition duration-300"
              >
                <h3 className="text-lg font-semibold text-slate-900">
                  {item.label}
                </h3>
                <p className="mt-2 text-slate-600">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
