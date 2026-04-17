import { X } from 'lucide-react';
import { useState } from 'react';

const CATEGORIES = ['General', 'Estrategia', 'Operaciones', 'Personas', 'Finanzas', 'Tecnología', 'Clientes', 'Mercado'];

export default function AddResponseModal({ onAdd, onClose }) {
  const [form, setForm] = useState({ question: '', answer: '', category: 'General', askedBy: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.question.trim() || !form.answer.trim()) return;
    onAdd(form);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
      <div className="relative bg-white rounded-2xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between p-5 border-b">
          <h2 className="text-lg font-semibold text-gray-900">Nueva Respuesta</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Pregunta *</label>
            <textarea
              value={form.question}
              onChange={e => setForm({ ...form, question: e.target.value })}
              placeholder="¿Cuál es la pregunta que hicieron?"
              className="w-full min-h-[80px] p-3 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-mckinsey-accent focus:border-mckinsey-accent"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Respuesta *</label>
            <textarea
              value={form.answer}
              onChange={e => setForm({ ...form, answer: e.target.value })}
              placeholder="Escribe la respuesta propuesta..."
              className="w-full min-h-[120px] p-3 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-mckinsey-accent focus:border-mckinsey-accent"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Categoría</label>
              <select
                value={form.category}
                onChange={e => setForm({ ...form, category: e.target.value })}
                className="w-full p-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-mckinsey-accent"
              >
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Preguntado por</label>
              <input
                type="text"
                value={form.askedBy}
                onChange={e => setForm({ ...form, askedBy: e.target.value })}
                placeholder="Nombre del líder"
                className="w-full p-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-mckinsey-accent"
              />
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 py-2.5 bg-mckinsey-accent text-white rounded-lg text-sm font-medium hover:bg-mckinsey-accent-light cursor-pointer"
            >
              Crear Respuesta
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 cursor-pointer"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
