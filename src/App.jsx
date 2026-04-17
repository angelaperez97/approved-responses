import { useState, useCallback } from 'react';
import Header from './components/Header';
import TabBar from './components/TabBar';
import ApprovedTab from './components/ApprovedTab';
import BacklogTab from './components/BacklogTab';
import {
  getApprovedResponses, getBacklogQuestions, getStats, getNeedsReview,
  addApprovedResponse, approveResponse, reapproveResponse, updateResponse, deleteResponse,
  addBacklogQuestion, incrementTimesAsked, promoteToApproved, deleteBacklogQuestion,
} from './store';

function useForceUpdate() {
  const [, setTick] = useState(0);
  return useCallback(() => setTick(t => t + 1), []);
}

export default function App() {
  const [activeTab, setActiveTab] = useState('approved');
  const refresh = useForceUpdate();

  const responses = getApprovedResponses();
  const backlog = getBacklogQuestions();
  const stats = getStats();
  const needsReview = getNeedsReview();
  const needsReviewIds = needsReview.map(r => r.id);

  const handleAddResponse = (form) => { addApprovedResponse(form); refresh(); };
  const handleApprove = (id) => { approveResponse(id); refresh(); };
  const handleReapprove = (id) => { reapproveResponse(id); refresh(); };
  const handleEdit = (id, updates) => { updateResponse(id, updates); refresh(); };
  const handleDeleteResponse = (id) => { deleteResponse(id); refresh(); };

  const handleAddBacklog = (form) => { addBacklogQuestion(form); refresh(); };
  const handlePromote = (id, answer) => { promoteToApproved(id, answer); refresh(); };
  const handleIncrement = (id) => { incrementTimesAsked(id); refresh(); };
  const handleDeleteBacklog = (id) => { deleteBacklogQuestion(id); refresh(); };

  return (
    <div className="min-h-screen bg-slate-100">
      <Header stats={stats} />
      <TabBar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        pendingCount={stats.pendingApproval}
        backlogHighPriority={stats.highPriorityBacklog}
      />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {activeTab === 'approved' ? (
          <ApprovedTab
            responses={responses}
            needsReviewIds={needsReviewIds}
            onAdd={handleAddResponse}
            onApprove={handleApprove}
            onReapprove={handleReapprove}
            onEdit={handleEdit}
            onDelete={handleDeleteResponse}
          />
        ) : (
          <BacklogTab
            questions={backlog}
            onAdd={handleAddBacklog}
            onPromote={handlePromote}
            onIncrement={handleIncrement}
            onDelete={handleDeleteBacklog}
          />
        )}
      </main>
    </div>
  );
}
