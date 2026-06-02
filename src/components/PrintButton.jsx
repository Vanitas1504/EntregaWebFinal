import { FiPrinter } from 'react-icons/fi';

export const PrintButton = ({ onClick, label = 'Imprimir Estadísticas' }) => {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 print:hidden"
    >
      <FiPrinter />
      {label}
    </button>
  );
};