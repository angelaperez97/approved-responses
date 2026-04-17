import { useState, useMemo } from 'react';
import { Plus, Search, ArrowDownUp } from 'lucide-react';
import BacklogCard from './BacklogCard';
import AddBacklogModal from './AddBacklogModal';

const SORT_OPTIONS = [
  { id: 'priority', label: 'Prioridad' },
  { id: 'times', label: 'Veces preguntada' },
  { id: 'recent', label: 'Más recientes' },
];

export default function BacklogTab({ questions, onAdd, onPromote, onIncrement, onDelete }) {
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('priority');

  const sorted = useMemo(() => {
    let result = [...questions];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(r =>
        r.question.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        (r.askedBy && r.askedBy.toLowerCase().includes(q))
      );
    }

    const priorityOrder = { high: 0, medium: 1, low: 2 };
    if (sort === 'priority') {
      result.sort((a, b) => (priorityOrder[a.priority] ?? 2) - (priorityOrder[b.priority] ?? 2));
    } else if (sort === 'times') {
      result.sort((a, b) => b.timesAsked - a.timesAsked);
    } else {
      result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    return result;
  }, [questions, search, sort]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="relative flex-1 min-w-[200px] max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Buscar en el backlog..."
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-mckinsey-accent focus:border-mckinsey-accent"
          />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <ArrowDownUp className="w-4 h-4 text-gray-400" />
          {SORT_OPTIONS.map(s => (
            <button
              key={s.id}
              onClick={() => setSort(s.id)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                sort === s.id
                  ? 'bg-mckinsey-accent text-white'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-mckinsey-accent text-white rounded-lg text-sm font-medium hover:bg-mckinsey-accent-light shadow-sm cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Nueva Pregunta
        </button>
      </div>

      {sorted.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-mckinsey-border">
          <p className="text-gray-500 text-lg">No hay preguntas en el backlog</p>
          <p className="text-gray-400 text-sm mt-1">Añade preguntas que vayas escuchando</p>
        </div>
      ) : (
        <div className="space-y-3">
          {sorted.map(item => (
            <BacklogCard
              key={item.id}
              item={item}
              onPromote={onPromote}
              onIncrement={onIncrement}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}

      {showModal && <AddBacklogModal onAdd={onAdd} onClose={() => setShowModal(false)} />}
    </div>
  );
}
