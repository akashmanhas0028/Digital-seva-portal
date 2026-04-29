const Stepper = ({ stepLabels, activeStep }) => {
  return (
    <div className="mb-8 grid gap-4 sm:grid-cols-3">
      {stepLabels.map((label, index) => {
        const completed = index < activeStep;
        const active = index === activeStep;
        return (
          <div
            key={label}
            className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold ${
                  completed
                    ? "bg-sky-600 text-white"
                    : active
                      ? "bg-sky-100 text-sky-700"
                      : "bg-slate-100 text-slate-500"
                }`}
              >
                {index + 1}
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">{label}</p>
                <p className="text-xs text-slate-500">
                  {completed
                    ? "Completed"
                    : active
                      ? "In progress"
                      : "Coming next"}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Stepper;
