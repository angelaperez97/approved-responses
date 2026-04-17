import { useState, useMemo } from 'react';
import { Plus, Search, Filter } from 'lucide-react';
import ResponseCard from './ResponseCard';
import AddResponseModal from './AddResponseModal';

const FILTERS = [
  { id: 'all', label: 'Todas' },
  { id: 'approved', label: 'Aprobadas' },
  { id: 'pending_approval', label: 'Pendientes' },
  { id: 'needs_review', label: 'Necesitan revisión' },
];

export default function ApprovedTab({ responses, needsReviewIds, onAdd, onApprove, onReapprove, onEdit, onDelete }) {
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const needsReviewSet = useMemo(() => new Set(needsReviewIds), [needsReviewIds]);

  const filtered = useMemo(() => {
    let result = [...responses];

    if (filter === 'approved') result = result.filter(r => r.status === 'approved' && !needsReviewSet.has(r.id));
    else if (filter === 'pending_approval') result = result.filter(r => r.status === 'pending_approval');
    else if (filter === 'needs_review') result = result.filter(r => needsReviewSet.has(r.id));

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(r =>
        r.question.toLowerCase().includes(q) ||
        r.answer.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q)
      );
    }

    result.sort((a, b) => {
      if (needsReviewSet.has(a.id) && !needsReviewSet.has(b.id)) return -1;
      if (!needsReviewSet.has(a.id) && needsReviewSet.has(b.id)) return 1;
      if (a.status === 'pending_approval' && b.status !== 'pending_approval') return -1;
      if (a.status !== 'pending_approval' && b.status === 'pending_approval') return 1;
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

    return result;
  }, [responses, search, filter, needsReviewSet]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="relative flex-1 min-w-[200px] max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Buscar preguntas o respuestas..."
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-mckinsey-accent focus:border-mckinsey-accent"
          />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Filter className="w-4 h-4 text-gray-400" />
          {FILTERS.map(f => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                filter === f.id
                  ? 'bg-mckinsey-accent text-white'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-mckinsey-accent text-white rounded-lg text-sm font-medium hover:bg-mckinsey-accent-light shadow-sm cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Nueva Respuesta
        </button>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-mckinsey-border">
          <p className="text-gray-500 text-lg">No hay respuestas que mostrar</p>
          <p className="text-gray-400 text-sm mt-1">Crea una nueva respuesta para empezar</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(item => (
            <ResponseCard
              key={item.id}
              item={item}
              onApprove={onApprove}
              onReapprove={onReapprove}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}

      {showModal && <AddResponseModal onAdd={onAdd} onClose={() => setShowModal(false)} />}
    </div>
  );
}
