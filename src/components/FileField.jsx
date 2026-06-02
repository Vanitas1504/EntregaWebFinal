export const FileField = ({ onChange, accept = 'image/*', capture, multiple = false }) => {
  return (
    <input
      type="file"
      accept={accept}
      capture={capture}
      multiple={multiple}
      onChange={onChange}
      className="block w-full cursor-pointer rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 file:mr-4 file:rounded-xl file:border-0 file:bg-slate-950 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:border-emerald-500"
    />
  );
};