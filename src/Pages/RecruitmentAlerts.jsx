import { Link } from "react-router-dom";

const alerts = [
  {
    title: "Central Recruitment Results Published",
    status: "Completed",
    summary:
      "Final results for the latest central recruitment drive are now available.",
    date: "Apr 28, 2026",
  },
  {
    title: "Admit Cards Released for Phase 2 Exams",
    status: "Released",
    summary:
      "Download admit cards and verify your exam center details immediately.",
    date: "Apr 26, 2026",
  },
  {
    title: "New Document Requirements Issued",
    status: "Policy Update",
    summary:
      "Updated document list for social welfare applications now includes Aadhaar and income proof.",
    date: "Apr 25, 2026",
  },
  {
    title: "Application Window Extended",
    status: "Open",
    summary: "Submission deadline extended by 3 days for selected services.",
    date: "Apr 24, 2026",
  },
];

const statusStyles = {
  Completed: "bg-emerald-100 text-emerald-700",
  Released: "bg-sky-100 text-sky-700",
  "Policy Update": "bg-violet-100 text-violet-700",
  Open: "bg-amber-100 text-amber-700",
};

const RecruitmentAlerts = () => {
  return (
    <section className="space-y-8 py-10">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-700">
              Recruitment Alerts
            </p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-900">
              Stay updated with the latest government recruitment news
            </h1>
            <p className="mt-4 max-w-2xl text-slate-600">
              Monitor active application windows, admit card releases, and
              policy bulletins in one place.
            </p>
          </div>
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Back to Home
          </Link>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          {alerts.map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-slate-600">{item.summary}</p>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${statusStyles[item.status]}`}
                >
                  {item.status}
                </span>
              </div>
              <p className="mt-4 text-sm text-slate-500">
                Published: {item.date}
              </p>
            </article>
          ))}
        </div>

        <aside className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-700">
            Why this matters
          </p>
          <div className="mt-4 space-y-4 text-slate-600">
            <p className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
              Keep your application ready by checking admit card release dates
              and document requirements.
            </p>
            <p className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
              Follow recruitment alerts to avoid missing deadlines for
              government services.
            </p>
            <p className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
              Use the portal to stay aligned with policy updates and nationwide
              service bulletins.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default RecruitmentAlerts;
