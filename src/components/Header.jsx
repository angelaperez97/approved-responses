import { ShieldCheck } from 'lucide-react';

export default function Header({ stats }) {
  return (
    <header className="bg-mckinsey-blue text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-blue-300" />
            <div>
              <h1 className="text-xl font-semibold tracking-tight">Approved Responses</h1>
              <p className="text-blue-300 text-sm">Knowledge Management Hub</p>
            </div>
          </div>
          <div className="flex gap-3 flex-wrap">
            <StatBadge label="Aprobadas" value={stats.totalApproved} color="bg-emerald-500" />
            <StatBadge label="Pendientes" value={stats.pendingApproval} color="bg-amber-500" />
            {stats.needsReview > 0 && (
              <StatBadge label="Re-revisar" value={stats.needsReview} color="bg-red-500" pulse />
            )}
            <StatBadge label="Backlog" value={stats.backlogCount} color="bg-blue-500" />
          </div>
        </div>
      </div>
    </header>
  );
}

function StatBadge({ label, value, color, pulse }) {
  return (
    <div className={`${color} px-3 py-1.5 rounded-lg text-white text-sm font-medium flex items-center gap-2 ${pulse ? 'animate-pulse' : ''}`}>
      <span className="font-bold">{value}</span>
      <span className="opacity-90">{label}</span>
    </div>
  );
}
