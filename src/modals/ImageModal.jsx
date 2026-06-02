export const ImageModal = ({ open, imageURL, title, onClose }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/80 px-4" onClick={onClose}>
      <div className="max-w-4xl overflow-hidden rounded-3xl bg-white shadow-soft" onClick={(event) => event.stopPropagation()}>
        <img src={imageURL} alt={title} className="max-h-[75vh] w-full object-contain" />
        <div className="flex items-center justify-between p-4">
          <p className="text-sm font-semibold text-slate-700">{title}</p>
          <button onClick={onClose} className="rounded-2xl bg-slate-950 px-4 py-2 text-sm font-semibold text-white">
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};