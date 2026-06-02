export const Field = ({ label, error, className = '', children, required }) => {
  return (
    <label className={`block ${className}`}>
      <span className="mb-2 block text-sm font-semibold text-slate-200">
        {label} {required ? <span className="text-rose-400">*</span> : null}
      </span>
      {children}
      {error ? <span className="mt-2 block text-xs text-rose-400">{error}</span> : null}
    </label>
  );
};