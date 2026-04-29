import { useFormData } from "../utils/FormContext";

const AdminDashboard = () => {
  const { formData, status } = useFormData();

  return (
    <section className="space-y-8 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-700">
          Admin Dashboard
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">
          Application status overview
        </h1>
        <p className="mt-2 text-slate-600">
          Track the active submission and review the current workflow status for
          the latest application.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
          <h2 className="text-xl font-semibold text-slate-900">
            Latest submission
          </h2>
          <p className="mt-4 text-slate-700">
            Name: {formData.fullName || "No submission yet"}
          </p>
          <p className="mt-2 text-slate-700">
            Service: {formData.applicationType || "—"}
          </p>
          <p className="mt-2 text-slate-700">
            Department: {formData.department || "—"}
          </p>
          <p className="mt-2 text-slate-700">
            Tracking ID: {formData.submissionId || "—"}
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
          <h2 className="text-xl font-semibold text-slate-900">
            Status timeline
          </h2>
          <div className="mt-4 space-y-3">
            {status.history.map((item, index) => (
              <div key={index} className="rounded-2xl bg-white p-4 shadow-sm">
                <p className="font-semibold text-slate-900">{item.label}</p>
                <p className="text-sm text-slate-600">{item.date}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdminDashboard;
