import { useEffect, useState } from 'react';
import { useAuthStore } from '../store/authStore';
import api from '../api/axios';
import {
  CheckCircle2, Clock, ListTodo, AlertCircle,
  TrendingUp, ArrowUpRight, Plus
} from 'lucide-react';
import { Link } from 'react-router-dom';

function StatCard({ title, value, icon: Icon, color, bg, border, change }) {
  return (
    <div className={`bg-white rounded-2xl p-6 border ${border} shadow-sm hover:shadow-md transition-all duration-200 group`}>
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-xl ${bg} border ${border}`}>
          <Icon className={`w-5 h-5 ${color}`} />
        </div>
        {change !== undefined && (
          <span className={`text-xs font-semibold px-2 py-1 rounded-full ${change >= 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-500'}`}>
            {change >= 0 ? '+' : ''}{change}%
          </span>
        )}
      </div>
      <p className="text-sm font-semibold text-neutral-500 mb-1">{title}</p>
      <h3 className="text-4xl font-black text-neutral-900 tracking-tight group-hover:text-primary-600 transition-colors">
        {value}
      </h3>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl p-6 border border-neutral-100 animate-pulse">
      <div className="w-10 h-10 bg-neutral-200 rounded-xl mb-4" />
      <div className="h-3 w-24 bg-neutral-200 rounded mb-3" />
      <div className="h-8 w-14 bg-neutral-200 rounded" />
    </div>
  );
}

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export default function Dashboard() {
  const { user } = useAuthStore();
  const [stats, setStats] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [statsRes, tasksRes] = await Promise.all([
          api.get('/dashboard/stats'),
          api.get('/tasks'),
        ]);
        setStats(statsRes.data);
        setTasks(tasksRes.data.slice(0, 5)); // show 5 most recent
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const completionRate = stats
    ? stats.totalTasks > 0 ? Math.round((stats.completedTasks / stats.totalTasks) * 100) : 0
    : 0;

  const statCards = [
    { title: 'Total Tasks', value: stats?.totalTasks ?? 0, icon: ListTodo, color: 'text-primary-600', bg: 'bg-primary-50', border: 'border-primary-100' },
    { title: 'Completed', value: stats?.completedTasks ?? 0, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100', change: 12 },
    { title: 'In Progress', value: stats?.pendingTasks ?? 0, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100' },
    { title: 'Overdue', value: stats?.overdueTasks ?? 0, icon: AlertCircle, color: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-100', change: -3 },
  ];

  const statusMeta = {
    'Done': { color: 'bg-emerald-100 text-emerald-700', dot: 'bg-emerald-500' },
    'In Progress': { color: 'bg-amber-100 text-amber-700', dot: 'bg-amber-500' },
    'Todo': { color: 'bg-neutral-100 text-neutral-600', dot: 'bg-neutral-400' },
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-primary-600 mb-1">{getGreeting()},</p>
          <h2 className="text-3xl font-black text-neutral-900 tracking-tight">{user?.name?.split(' ')[0]} 👋</h2>
          <p className="text-neutral-500 mt-1 text-sm">Here's what's happening with your projects today.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-neutral-200 shadow-sm">
            <TrendingUp className="w-4 h-4 text-emerald-500" />
            <span className="text-sm font-semibold text-neutral-700">{completionRate}% complete</span>
          </div>
          <Link to="/tasks">
            <button className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-bold px-4 py-2 rounded-xl shadow-md shadow-primary-500/25 transition-all">
              <Plus className="w-4 h-4" />
              Add Task
            </button>
          </Link>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {loading ? [...Array(4)].map((_, i) => <SkeletonCard key={i} />) : statCards.map((c, i) => <StatCard key={i} {...c} />)}
      </div>

      {/* Progress Bar */}
      {!loading && stats && (
        <div className="bg-white rounded-2xl p-6 border border-neutral-100 shadow-sm">
          <div className="flex justify-between items-center mb-3">
            <p className="text-sm font-bold text-neutral-700">Overall Completion</p>
            <span className="text-sm font-black text-primary-600">{completionRate}%</span>
          </div>
          <div className="w-full bg-neutral-100 rounded-full h-2.5 overflow-hidden">
            <div
              className="h-2.5 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 transition-all duration-700"
              style={{ width: `${completionRate}%` }}
            />
          </div>
          <div className="mt-3 flex gap-4 text-xs text-neutral-500 font-medium flex-wrap">
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-neutral-300"></span>To Do: {stats.pendingTasks - stats.overdueTasks > 0 ? stats.pendingTasks - stats.overdueTasks : 0}</span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-amber-400"></span>In Progress: {stats.pendingTasks}</span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-400"></span>Done: {stats.completedTasks}</span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-rose-400"></span>Overdue: {stats.overdueTasks}</span>
          </div>
        </div>
      )}

      {/* Recent Tasks */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-black text-neutral-900">Recent Tasks</h3>
          <Link to="/tasks" className="text-sm font-semibold text-primary-600 hover:text-primary-700 flex items-center gap-1">
            View all <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-neutral-100 shadow-sm overflow-hidden">
          {loading ? (
            <div className="divide-y divide-neutral-100">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="p-4 flex items-center gap-4 animate-pulse">
                  <div className="w-2 h-2 rounded-full bg-neutral-200 flex-shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3.5 w-48 bg-neutral-200 rounded" />
                    <div className="h-3 w-28 bg-neutral-100 rounded" />
                  </div>
                  <div className="h-6 w-20 bg-neutral-100 rounded-full" />
                </div>
              ))}
            </div>
          ) : tasks.length === 0 ? (
            <div className="py-16 text-center">
              <ListTodo className="w-10 h-10 text-neutral-300 mx-auto mb-3" />
              <p className="text-neutral-500 text-sm font-semibold">No tasks yet.</p>
              <p className="text-neutral-400 text-xs mt-1">Go to Tasks and create your first task.</p>
            </div>
          ) : (
            <div className="divide-y divide-neutral-100">
              {tasks.map((task) => {
                const meta = statusMeta[task.status] || statusMeta['Todo'];
                const isOverdue = task.deadline && new Date(task.deadline) < new Date() && task.status !== 'Done';
                return (
                  <div key={task._id} className="p-4 flex items-center gap-4 hover:bg-neutral-50 transition-colors">
                    <span className={`w-2 h-2 rounded-full flex-shrink-0 ${meta.dot}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-neutral-900 truncate">{task.title}</p>
                      <p className="text-xs text-neutral-400 mt-0.5">{task.project?.name || 'No project'} · {task.assignedTo?.name}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {isOverdue && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-600">Overdue</span>
                      )}
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${meta.color}`}>
                        {task.status}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
