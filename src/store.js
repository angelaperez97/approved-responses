import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY = 'approved-responses-data';

const REVIEW_THRESHOLD_DAYS = 90;

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }
  return { approvedResponses: [], backlogQuestions: [] };
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function getData() {
  return loadData();
}

export function getApprovedResponses() {
  return loadData().approvedResponses;
}

export function getBacklogQuestions() {
  return loadData().backlogQuestions;
}

export function addApprovedResponse({ question, answer, category, askedBy }) {
  const data = loadData();
  const entry = {
    id: uuidv4(),
    question,
    answer,
    category: category || 'General',
    askedBy: askedBy || '',
    createdAt: new Date().toISOString(),
    approvedAt: null,
    approvedBy: null,
    lastReviewedAt: null,
    status: 'pending_approval',
    history: [],
  };
  data.approvedResponses.push(entry);
  saveData(data);
  return entry;
}

export function approveResponse(id, approverName) {
  const data = loadData();
  const item = data.approvedResponses.find(r => r.id === id);
  if (!item) return null;
  item.status = 'approved';
  item.approvedAt = new Date().toISOString();
  item.approvedBy = approverName || 'Senior Partner';
  item.lastReviewedAt = new Date().toISOString();
  item.history.push({ action: 'approved', date: new Date().toISOString(), by: item.approvedBy });
  saveData(data);
  return item;
}

export function reapproveResponse(id) {
  const data = loadData();
  const item = data.approvedResponses.find(r => r.id === id);
  if (!item) return null;
  item.lastReviewedAt = new Date().toISOString();
  item.history.push({ action: 're-approved', date: new Date().toISOString(), by: item.approvedBy });
  saveData(data);
  return item;
}

export function updateResponse(id, { question, answer, category }) {
  const data = loadData();
  const item = data.approvedResponses.find(r => r.id === id);
  if (!item) return null;
  if (question !== undefined) item.question = question;
  if (answer !== undefined) item.answer = answer;
  if (category !== undefined) item.category = category;
  item.lastReviewedAt = new Date().toISOString();
  item.history.push({ action: 'updated', date: new Date().toISOString(), by: item.approvedBy });
  saveData(data);
  return item;
}

export function deleteResponse(id) {
  const data = loadData();
  data.approvedResponses = data.approvedResponses.filter(r => r.id !== id);
  saveData(data);
}

export function addBacklogQuestion({ question, category, askedBy, source }) {
  const data = loadData();
  const entry = {
    id: uuidv4(),
    question,
    category: category || 'General',
    askedBy: askedBy || '',
    source: source || '',
    timesAsked: 1,
    createdAt: new Date().toISOString(),
    notes: '',
    priority: 'low',
  };
  data.backlogQuestions.push(entry);
  saveData(data);
  return entry;
}

export function updateBacklogQuestion(id, updates) {
  const data = loadData();
  const item = data.backlogQuestions.find(q => q.id === id);
  if (!item) return null;
  Object.assign(item, updates);
  saveData(data);
  return item;
}

export function incrementTimesAsked(id) {
  const data = loadData();
  const item = data.backlogQuestions.find(q => q.id === id);
  if (!item) return null;
  item.timesAsked += 1;
  if (item.timesAsked >= 5) item.priority = 'high';
  else if (item.timesAsked >= 3) item.priority = 'medium';
  saveData(data);
  return item;
}

export function promoteToApproved(id, answer) {
  const data = loadData();
  const idx = data.backlogQuestions.findIndex(q => q.id === id);
  if (idx === -1) return null;
  const backlogItem = data.backlogQuestions[idx];
  const entry = {
    id: uuidv4(),
    question: backlogItem.question,
    answer: answer || '',
    category: backlogItem.category,
    askedBy: backlogItem.askedBy,
    createdAt: new Date().toISOString(),
    approvedAt: null,
    approvedBy: null,
    lastReviewedAt: null,
    status: 'pending_approval',
    history: [{ action: 'promoted from backlog', date: new Date().toISOString(), by: 'System' }],
  };
  data.approvedResponses.push(entry);
  data.backlogQuestions.splice(idx, 1);
  saveData(data);
  return entry;
}

export function deleteBacklogQuestion(id) {
  const data = loadData();
  data.backlogQuestions = data.backlogQuestions.filter(q => q.id !== id);
  saveData(data);
}

export function getNeedsReview() {
  const data = loadData();
  const now = new Date();
  return data.approvedResponses.filter(r => {
    if (r.status !== 'approved') return false;
    const lastReview = new Date(r.lastReviewedAt);
    const daysSince = (now - lastReview) / (1000 * 60 * 60 * 24);
    return daysSince >= REVIEW_THRESHOLD_DAYS;
  });
}

export function getStats() {
  const data = loadData();
  const needsReview = getNeedsReview();
  return {
    totalApproved: data.approvedResponses.filter(r => r.status === 'approved').length,
    pendingApproval: data.approvedResponses.filter(r => r.status === 'pending_approval').length,
    needsReview: needsReview.length,
    backlogCount: data.backlogQuestions.length,
    highPriorityBacklog: data.backlogQuestions.filter(q => q.priority === 'high').length,
  };
}

export { REVIEW_THRESHOLD_DAYS };
