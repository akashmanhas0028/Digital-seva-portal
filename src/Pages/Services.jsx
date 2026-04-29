const Services = () => {
  return (
    <section className="space-y-8 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
      <div className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-700">
          Services
        </p>
        <h1 className="text-3xl font-semibold text-slate-900">
          Available government application paths
        </h1>
        <p className="max-w-2xl text-slate-600">
          The portal supports standard citizen requests in a guided format.
          Choose a service and complete the form with confidence.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {[
          {
            title: "Identity Documents",
            description:
              "Apply for ID cards, certificates, and updates with document upload support.",
          },
          {
            title: "Licenses & Permits",
            description:
              "Request new permits or renew existing licensing documents online.",
          },
          {
            title: "Tax & Records",
            description:
              "Submit tax forms and record updates using the easy review flow.",
          },
        ].map((item) => (
          <article
            key={item.title}
            className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm"
          >
            <h2 className="text-xl font-semibold text-slate-900">
              {item.title}
            </h2>
            <p className="mt-3 text-slate-600">{item.description}</p>
          </article>
        ))}
      </div>

      <div className="rounded-3xl border border-slate-200 bg-sky-50 p-6">
        <p className="text-slate-700">
          The portal is designed to keep workflows simple, secure, and
          transparent for citizens and administrators.
        </p>
      </div>
    </section>
  );
};

export default Services;
