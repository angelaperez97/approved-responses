import { CheckCircle, Archive } from 'lucide-react';

const tabs = [
  { id: 'approved', label: 'Respuestas Aprobadas', icon: CheckCircle },
  { id: 'backlog', label: 'Backlog de Preguntas', icon: Archive },
];

export default function TabBar({ activeTab, onTabChange, pendingCount, backlogHighPriority }) {
  return (
    <div className="bg-white border-b border-mckinsey-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <nav className="flex gap-1">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            const badge = tab.id === 'approved' ? pendingCount : backlogHighPriority;
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'border-mckinsey-accent text-mckinsey-accent'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
                {badge > 0 && (
                  <span className={`ml-1 px-2 py-0.5 rounded-full text-xs font-bold text-white ${
                    tab.id === 'approved' ? 'bg-amber-500' : 'bg-red-500'
                  }`}>
                    {badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
