const FileInput = ({ label, id, register, errors }) => {
  return (
    <label className="block space-y-2 text-sm font-medium text-slate-800">
      <span>{label}</span>
      <input
        id={id}
        type="file"
        accept=".pdf,.jpg,.jpeg,.png"
        {...register(id)}
        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm transition file:cursor-pointer file:border-0 file:bg-slate-100 file:px-3 file:py-2 file:text-slate-700 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
      />
      {errors?.[id] && (
        <p className="text-sm text-rose-600">{errors[id].message}</p>
      )}
    </label>
  );
};

export default FileInput;
