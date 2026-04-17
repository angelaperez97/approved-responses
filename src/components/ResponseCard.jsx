import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';
import {
  CheckCircle, Clock, AlertTriangle, Edit3, Trash2,
  RotateCcw, ChevronDown, ChevronUp, User, Tag,
} from 'lucide-react';
import { useState } from 'react';
import { REVIEW_THRESHOLD_DAYS } from '../store';

function needsReview(item) {
  if (item.status !== 'approved') return false;
  const lastReview = new Date(item.lastReviewedAt);
  const daysSince = (Date.now() - lastReview) / (1000 * 60 * 60 * 24);
  return daysSince >= REVIEW_THRESHOLD_DAYS;
}

export default function ResponseCard({ item, onApprove, onReapprove, onEdit, onDelete }) {
  const [expanded, setExpanded] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editAnswer, setEditAnswer] = useState(item.answer);
  const isStale = needsReview(item);

  const statusConfig = {
    approved: { icon: CheckCircle, text: 'Aprobada', cls: 'text-emerald-600 bg-emerald-50' },
    pending_approval: { icon: Clock, text: 'Pendiente de aprobación', cls: 'text-amber-600 bg-amber-50' },
  };
  const st = statusConfig[item.status] || statusConfig.pending_approval;
  const StatusIcon = st.icon;

  return (
    <div className={`bg-white rounded-xl border shadow-sm transition-all hover:shadow-md ${
      isStale ? 'border-red-300 ring-2 ring-red-100' : 'border-mckinsey-border'
    }`}>
      {isStale && (
        <div className="bg-red-50 border-b border-red-200 px-4 py-2 rounded-t-xl flex items-center gap-2 text-red-700 text-sm">
          <AlertTriangle className="w-4 h-4" />
          <span className="font-medium">Necesita re-revisión</span>
          <span className="text-red-500">
            — Última revisión: {formatDistanceToNow(new Date(item.lastReviewedAt), { addSuffix: true, locale: es })}
          </span>
        </div>
      )}

      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${st.cls}`}>
                <StatusIcon className="w-3.5 h-3.5" />
                {st.text}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
                <Tag className="w-3 h-3" />
                {item.category}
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
          <div className="mt-4 space-y-4">
            {editing ? (
              <div className="space-y-3">
                <textarea
                  value={editAnswer}
                  onChange={e => setEditAnswer(e.target.value)}
                  className="w-full min-h-[120px] p-3 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-mckinsey-accent focus:border-mckinsey-accent"
                />
                <div className="flex gap-2">
                  <button
                    onClick={() => { onEdit(item.id, { answer: editAnswer }); setEditing(false); }}
                    className="px-3 py-1.5 bg-mckinsey-accent text-white rounded-lg text-sm font-medium hover:bg-mckinsey-accent-light cursor-pointer"
                  >
                    Guardar cambios
                  </button>
                  <button
                    onClick={() => { setEditAnswer(item.answer); setEditing(false); }}
                    className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 cursor-pointer"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">
                {item.answer || <span className="italic text-gray-400">Sin respuesta aún</span>}
              </div>
            )}

            <div className="flex items-center gap-3 text-xs text-gray-500 flex-wrap">
              {item.approvedAt && (
                <span>Aprobada: {new Date(item.approvedAt).toLocaleDateString('es-ES')}</span>
              )}
              {item.lastReviewedAt && (
                <span>Última revisión: {new Date(item.lastReviewedAt).toLocaleDateString('es-ES')}</span>
              )}
              {item.approvedBy && <span>Por: {item.approvedBy}</span>}
            </div>

            <div className="flex gap-2 pt-2 border-t border-gray-100 flex-wrap">
              {item.status === 'pending_approval' && (
                <button
                  onClick={() => onApprove(item.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 cursor-pointer"
                >
                  <CheckCircle className="w-4 h-4" />
                  Aprobar
                </button>
              )}
              {isStale && (
                <button
                  onClick={() => onReapprove(item.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Confirmar vigente
                </button>
              )}
              <button
                onClick={() => setEditing(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 cursor-pointer"
              >
                <Edit3 className="w-4 h-4" />
                Editar
              </button>
              <button
                onClick={() => { if (window.confirm('¿Eliminar esta respuesta?')) onDelete(item.id); }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-50 text-red-700 rounded-lg text-sm font-medium hover:bg-red-100 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                Eliminar
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
