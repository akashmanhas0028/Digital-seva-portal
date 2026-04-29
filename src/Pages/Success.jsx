import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useFormData } from "../utils/FormContext";

const Success = () => {
  const { formData, status, resetForm } = useFormData();
  const navigate = useNavigate();

  useEffect(() => {
    if (!formData.submissionId) {
      navigate("/apply");
    }
  }, [formData, navigate]);

  return (
    <section className="space-y-8 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-700">
          Success
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">
          Your application is submitted
        </h1>
        <p className="mt-2 text-slate-600">
          Thank you for using the Gov Form Portal. Your request has been
          received and is ready for status tracking.
        </p>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
        <p className="text-slate-700">Tracking ID:</p>
        <p className="mt-2 text-2xl font-semibold text-slate-900">
          {formData.submissionId}
        </p>
        <p className="mt-4 text-slate-700">Current status: {status.current}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {status.history.map((item, index) => (
          <div
            key={index}
            className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <p className="text-sm font-semibold text-slate-900">{item.label}</p>
            <p className="mt-2 text-slate-600">{item.date}</p>
          </div>
        ))}
      </div>

      <button
        onClick={resetForm}
        className="rounded-full bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
      >
        Start new application
      </button>
    </section>
  );
};

export default Success;
