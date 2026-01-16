
import React from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Calendar, 
  RefreshCcw, 
  BarChart2, 
  Newspaper, 
  Heart, 
  Timer, 
  MessageSquareQuote,
  CheckCircle2
} from 'lucide-react';

export const NAVIGATION_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  { id: 'planner', label: 'Study Planner', icon: <Calendar size={20} /> },
  { id: 'syllabus', label: 'Syllabus Tracker', icon: <CheckCircle2 size={20} /> },
  { id: 'revision', label: 'Revision Hub', icon: <RefreshCcw size={20} /> },
  { id: 'mocks', label: 'Mock Tracker', icon: <BarChart2 size={20} /> },
  { id: 'news', label: 'Current Affairs', icon: <Newspaper size={20} /> },
  { id: 'life', label: 'Life Balance', icon: <Heart size={20} /> },
  { id: 'focus', label: 'Focus Mode', icon: <Timer size={20} /> },
  { id: 'motivation', label: 'Motivation', icon: <MessageSquareQuote size={20} /> },
];

export const INITIAL_SYLLABUS = [
  { id: '1', category: 'Prelims', subject: 'History', topic: 'Ancient India', status: 'NOT_STARTED' },
  { id: '2', category: 'Prelims', subject: 'Polity', topic: 'Fundamental Rights', status: 'IN_PROGRESS' },
  { id: '3', category: 'Prelims', subject: 'Geography', topic: 'Indian Rivers', status: 'COMPLETED' },
  { id: '4', category: 'Mains', subject: 'Ethics', topic: 'Attitude', status: 'NOT_STARTED' },
  { id: '5', category: 'Mains', subject: 'Economy', topic: 'Inclusive Growth', status: 'REVISED' },
];

export const CATEGORIES = ['Polity', 'History', 'Economy', 'Environment', 'Geography', 'IR', 'Science & Tech', 'Ethics'];
