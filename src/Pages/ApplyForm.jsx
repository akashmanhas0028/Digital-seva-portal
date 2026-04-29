import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { applicationSchema } from "../forms/formSchema";
import { useFormData } from "../utils/FormContext";
import FormInput from "../Components/FormInput";
import FileInput from "../Components/FileInput";
import Stepper from "../Components/Stepper";
import { formSteps } from "../utils/steps";

const ApplyForm = () => {
  const { formData, updateForm } = useFormData();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    mode: "onTouched",
    resolver: zodResolver(applicationSchema),
    defaultValues: formData,
  });

  const applicationType = watch("applicationType");

  const onSubmit = (data) => {
    updateForm(data);
    if (step < formSteps.length - 1) {
      setStep(step + 1);
      return;
    }
    navigate("/preview");
  };

  return (
    <section className="space-y-8 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-700">
          Apply Form
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">
          Complete your application in clear steps
        </h1>
        <p className="mt-2 text-slate-600">
          Use the stepper to move through the application process, upload your
          supporting document, and preview your submission.
        </p>
      </div>

      <Stepper stepLabels={formSteps} activeStep={step} />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {step === 0 && (
          <div className="grid gap-6 md:grid-cols-2">
            <FormInput
              label="Full Name"
              id="fullName"
              placeholder="Enter your full name"
              register={register}
              errors={errors}
            />
            <FormInput
              label="Email Address"
              id="email"
              type="email"
              placeholder="you@example.com"
              register={register}
              errors={errors}
            />
            <FormInput
              label="Phone Number"
              id="phone"
              placeholder="1234567890"
              register={register}
              errors={errors}
            />
            <FormInput
              label="Date of Birth"
              id="dob"
              type="date"
              register={register}
              errors={errors}
            />
            <FormInput
              label="National ID Number"
              id="nationalId"
              placeholder="Enter your ID number"
              register={register}
              errors={errors}
            />
          </div>
        )}

        {step === 1 && (
          <div className="grid gap-6 md:grid-cols-2">
            <label className="block text-sm font-medium text-slate-800">
              <span>Application Type</span>
              <select
                {...register("applicationType")}
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
              >
                <option value="identity">Identity Document</option>
                <option value="license">License or Permit</option>
                <option value="tax">Tax Record</option>
                <option value="other">Other Service</option>
              </select>
            </label>

            <label className="block text-sm font-medium text-slate-800">
              <span>Department</span>
              <select
                {...register("department")}
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
              >
                <option value="Public Services">Public Services</option>
                <option value="Citizen Affairs">Citizen Affairs</option>
                <option value="Transport">Transport</option>
                <option value="Health">Health</option>
              </select>
            </label>

            {applicationType === "other" && (
              <FormInput
                label="Other Service Name"
                id="otherService"
                placeholder="Describe the service"
                register={register}
                errors={errors}
              />
            )}

            <FormInput
              label="Postal Code / Pincode"
              id="pincode"
              placeholder="Enter your postal code"
              register={register}
              errors={errors}
            />
            <FormInput
              label="Country"
              id="country"
              placeholder="Enter your country"
              register={register}
              errors={errors}
            />

            <label className="block text-sm font-medium text-slate-800 md:col-span-2">
              <span>Permanent Address</span>
              <textarea
                {...register("address")}
                rows="3"
                placeholder="Enter your full permanent address"
                className={`mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200 ${
                  errors.address ? "border-rose-500" : ""
                }`}
              />
              {errors.address && (
                <p className="text-sm text-rose-600">
                  {errors.address.message}
                </p>
              )}
            </label>

            <label className="block text-sm font-medium text-slate-800 md:col-span-2">
              <span>Alternate Address</span>
              <textarea
                {...register("alternateAddress")}
                rows="3"
                placeholder="Enter an alternate address if required"
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
              />
            </label>
          </div>
        )}

        {step === 2 && (
          <div className="grid gap-6 md:grid-cols-2">
            <FileInput
              label="Upload Document"
              id="document"
              register={register}
              errors={errors}
            />
            <label className="block text-sm font-medium text-slate-800 md:col-span-2">
              <span>Additional Notes</span>
              <textarea
                {...register("notes")}
                rows="4"
                placeholder="Share any extra information for your request"
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
              />
            </label>
          </div>
        )}

        <div className="flex flex-col gap-4 sm:flex-row sm:justify-between">
          <button
            type="button"
            disabled={step === 0}
            onClick={() => setStep(Math.max(0, step - 1))}
            className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Back
          </button>
          <button
            type="submit"
            className="rounded-full bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
          >
            {step < formSteps.length - 1 ? "Continue" : "Review & Preview"}
          </button>
        </div>
      </form>
    </section>
  );
};

export default ApplyForm;
