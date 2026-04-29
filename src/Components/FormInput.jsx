const FormInput = ({
  label,
  id,
  type = "text",
  register,
  errors,
  placeholder,
}) => {
  return (
    <label className="block space-y-2 text-sm font-medium text-slate-800">
      <span>{label}</span>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        {...register(id)}
        className={`w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200 ${
          errors?.[id] ? "border-rose-500" : ""
        }`}
      />
      {errors?.[id] && (
        <p className="text-sm text-rose-600">{errors[id].message}</p>
      )}
    </label>
  );
};

export default FormInput;
