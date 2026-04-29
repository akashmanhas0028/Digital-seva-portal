import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFormData } from "../utils/FormContext";
import { submitGovtForm } from "../services/formService";

const Preview = () => {
  const { formData, submitForm, status } = useFormData();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [tracking, setTracking] = useState(null);

  useEffect(() => {
    if (!formData.fullName) {
      navigate("/apply");
    }
  }, [formData, navigate]);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    const result = await submitGovtForm(formData);
    submitForm(result.trackingId);
    setTracking(result.trackingId);
    setIsSubmitting(false);
    navigate("/success");
  };

  return (
    <section className="space-y-8 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-700">
          Preview
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">
          Review your application before submitting
        </h1>
        <p className="mt-2 text-slate-600">
          Confirm the details, attached document, and service choices before the
          final submission.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
          <h2 className="text-xl font-semibold text-slate-900">
            Applicant Details
          </h2>
          <p className="mt-4 text-slate-700">Full Name: {formData.fullName}</p>
          <p className="mt-2 text-slate-700">Email: {formData.email}</p>
          <p className="mt-2 text-slate-700">Phone: {formData.phone}</p>
          <p className="mt-2 text-slate-700">Date of Birth: {formData.dob}</p>
          <p className="mt-2 text-slate-700">
            National ID: {formData.nationalId}
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
          <h2 className="text-xl font-semibold text-slate-900">
            Application Summary
          </h2>
          <p className="mt-4 text-slate-700">
            Service type: {formData.applicationType}
          </p>
          <p className="mt-2 text-slate-700">
            Department: {formData.department}
          </p>
          {formData.applicationType === "other" && (
            <p className="mt-2 text-slate-700">
              Other service: {formData.otherService}
            </p>
          )}
          <p className="mt-2 text-slate-700">Pincode: {formData.pincode}</p>
          <p className="mt-2 text-slate-700">Country: {formData.country}</p>
          <p className="mt-2 text-slate-700">
            Notes: {formData.notes || "None"}
          </p>
          <p className="mt-2 text-slate-700">
            Document: {formData.document?.name || "No file selected"}
          </p>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
        <h2 className="text-xl font-semibold text-slate-900">
          Address details
        </h2>
        <p className="mt-4 text-slate-700">
          Permanent Address: {formData.address}
        </p>
        <p className="mt-2 text-slate-700">
          Alternate Address: {formData.alternateAddress || "None"}
        </p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:justify-end">
        <button
          onClick={() => navigate("/apply")}
          className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
        >
          Edit Application
        </button>
        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="rounded-full bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Submitting..." : "Submit Application"}
        </button>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 text-slate-600">
        <p>
          Current form status: <strong>{status.current}</strong>
        </p>
        <p className="mt-2">
          A final tracking number will be generated once you submit.
        </p>
      </div>
    </section>
  );
};

export default Preview;
