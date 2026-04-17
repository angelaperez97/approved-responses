import {
  ArrowUpRight, Trash2, Plus, Tag, User, TrendingUp,
  ChevronDown, ChevronUp,
} from 'lucide-react';
import { useState } from 'react';

const priorityConfig = {
  low: { label: 'Baja', cls: 'bg-gray-100 text-gray-600' },
  medium: { label: 'Media', cls: 'bg-amber-50 text-amber-700' },
  high: { label: 'Alta', cls: 'bg-red-50 text-red-700' },
};

export default function BacklogCard({ item, onPromote, onIncrement, onDelete }) {
  const [expanded, setExpanded] = useState(false);
  const [answer, setAnswer] = useState('');
  const [showPromote, setShowPromote] = useState(false);
  const p = priorityConfig[item.priority] || priorityConfig.low;

  return (
    <div className={`bg-white rounded-xl border shadow-sm transition-all hover:shadow-md ${
      item.priority === 'high' ? 'border-red-200' : 'border-mckinsey-border'
    }`}>
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${p.cls}`}>
                <TrendingUp className="w-3 h-3" />
                Prioridad: {p.label}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
                <Tag className="w-3 h-3" />
                {item.category}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-50 text-purple-700">
                x{item.timesAsked} veces preguntada
              </span>
              {item.askedBy && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                  <User className="w-3 h-3" />
                  {item.askedBy}
                </span>
              )}
            </div>
            <h3 className="text-base font-semibold text-gray-900 leading-snug">{item.question}</h3>
          </div>
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-gray-400 hover:text-gray-600 p-1 cursor-pointer"
          >
            {expanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>
        </div>

        {expanded && (
          <div className="mt-4 space-y-3">
            <div className="text-xs text-gray-500">
              Añadida: {new Date(item.createdAt).toLocaleDateString('es-ES')}
              {item.source && <> · Fuente: {item.source}</>}
            </div>

            <div className="flex gap-2 pt-2 border-t border-gray-100 flex-wrap">
              <button
                onClick={() => onIncrement(item.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-purple-50 text-purple-700 rounded-lg text-sm font-medium hover:bg-purple-100 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                +1 vez preguntada
              </button>
              <button
                onClick={() => setShowPromote(!showPromote)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-lg text-sm font-medium hover:bg-emerald-100 cursor-pointer"
              >
                <ArrowUpRight className="w-4 h-4" />
                Promover a Respuestas
              </button>
              <button
                onClick={() => { if (window.confirm('¿Eliminar esta pregunta?')) onDelete(item.id); }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-50 text-red-700 rounded-lg text-sm font-medium hover:bg-red-100 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                Eliminar
              </button>
            </div>

            {showPromote && (
              <div className="bg-emerald-50 rounded-lg p-4 space-y-3 border border-emerald-200">
                <p className="text-sm font-medium text-emerald-800">Escribe la respuesta para promover esta pregunta:</p>
                <textarea
                  value={answer}
                  onChange={e => setAnswer(e.target.value)}
                  placeholder="Escribe la respuesta aquí..."
                  className="w-full min-h-[100px] p-3 border border-emerald-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
                />
                <div className="flex gap-2">
                  <button
                    onClick={() => { onPromote(item.id, answer); setShowPromote(false); setAnswer(''); }}
                    className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 cursor-pointer"
                  >
                    Promover
                  </button>
                  <button
                    onClick={() => { setShowPromote(false); setAnswer(''); }}
                    className="px-3 py-1.5 bg-white text-gray-700 rounded-lg text-sm font-medium border hover:bg-gray-50 cursor-pointer"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
