import { useEffect, useState } from 'react';
import { useAuthStore } from '../store/authStore';
import api from '../api/axios';
import { format, isPast, parseISO } from 'date-fns';
import { Plus, Calendar, Clock, AlertCircle, CheckCircle2, Circle, MoreHorizontal } from 'lucide-react';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';

const PRIORITY_META = {
  High: { color: 'bg-rose-100 text-rose-700', dot: 'bg-rose-500' },
  Medium: { color: 'bg-amber-100 text-amber-700', dot: 'bg-amber-500' },
  Low: { color: 'bg-sky-100 text-sky-700', dot: 'bg-sky-500' },
};

const COLUMNS = [
  { id: 'Todo', title: 'To Do', icon: Circle, dot: 'bg-neutral-400', header: 'bg-neutral-100' },
  { id: 'In Progress', title: 'In Progress', icon: Clock, dot: 'bg-amber-500', header: 'bg-amber-50' },
  { id: 'Done', title: 'Completed', icon: CheckCircle2, dot: 'bg-emerald-500', header: 'bg-emerald-50' },
];

export default function TaskBoard() {
  const { user } = useAuthStore();
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTask, setNewTask] = useState({
    title: '', description: '', project: '',
    assignedTo: '', deadline: '', status: 'Todo', priority: 'Medium',
  });

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [tasksRes, projectsRes] = await Promise.all([
        api.get('/tasks'),
        api.get('/projects'),
      ]);
      setTasks(tasksRes.data);
      setProjects(projectsRes.data);

      if (user?.role === 'Admin') {
        try {
          const usersRes = await api.get('/users');
          setUsers(usersRes.data);
        } catch (_) {}
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    setTasks(prev => prev.map(t => t._id === taskId ? { ...t, status: newStatus } : t));
    try {
      await api.put(`/tasks/${taskId}`, { status: newStatus });
    } catch {
      fetchData();
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    try {
      await api.post('/tasks', newTask);
      setIsModalOpen(false);
      setNewTask({ title: '', description: '', project: '', assignedTo: '', deadline: '', status: 'Todo', priority: 'Medium' });
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const assignableUsers = users.length > 0
    ? users
    : [{ _id: user?._id, name: user?.name }];

  return (
    <div className="flex flex-col h-full max-w-full overflow-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 flex-shrink-0">
        <div>
          <h2 className="text-3xl font-black text-neutral-900 tracking-tight">Task Board</h2>
          <p className="text-sm text-neutral-500 mt-1">{tasks.length} total tasks · update status by selecting below each card</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} className="gap-2 shadow-md shadow-primary-500/20">
          <Plus className="w-4 h-4" />
          Add Task
        </Button>
      </div>

      {/* Kanban Columns */}
      <div className="flex-1 flex gap-5 overflow-x-auto pb-4">
        {loading ? (
          <div className="w-full flex justify-center py-16">
            <div className="w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          COLUMNS.map(col => {
            const ColIcon = col.icon;
            const colTasks = tasks.filter(t => t.status === col.id);
            return (
              <div key={col.id} className="flex-shrink-0 w-80 flex flex-col bg-neutral-50 border border-neutral-200/60 rounded-2xl overflow-hidden">
                {/* Column Header */}
                <div className={`px-4 py-3 border-b border-neutral-200/60 flex items-center justify-between ${col.header}`}>
                  <div className="flex items-center gap-2">
                    <ColIcon className={`w-4 h-4 ${col.id === 'Done' ? 'text-emerald-600' : col.id === 'In Progress' ? 'text-amber-600' : 'text-neutral-500'}`} />
                    <span className="font-bold text-sm text-neutral-800">{col.title}</span>
                    <span className="bg-white text-neutral-600 text-xs font-bold px-2 py-0.5 rounded-full border border-neutral-200">
                      {colTasks.length}
                    </span>
                  </div>
                  <button className="text-neutral-400 hover:text-neutral-600">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>

                {/* Cards */}
                <div className="flex-1 overflow-y-auto p-3 space-y-3">
                  {colTasks.map(task => {
                    const isOverdue = task.deadline && isPast(parseISO(task.deadline)) && task.status !== 'Done';
                    const priority = task.priority || 'Medium';
                    const pm = PRIORITY_META[priority];

                    return (
                      <div key={task._id} className="bg-white rounded-xl border border-neutral-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 group">
                        {/* Tags row */}
                        <div className="flex flex-wrap gap-1.5 mb-3">
                          <span className="text-[10px] uppercase tracking-wider font-bold text-primary-600 bg-primary-50 px-2 py-0.5 rounded-md border border-primary-100">
                            {task.project?.name || 'General'}
                          </span>
                          <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-md ${pm.color}`}>
                            {priority}
                          </span>
                        </div>

                        {/* Title */}
                        <h4 className="font-bold text-sm text-neutral-900 leading-snug mb-1 group-hover:text-primary-700 transition-colors">{task.title}</h4>
                        {task.description && (
                          <p className="text-xs text-neutral-500 line-clamp-2 mb-3">{task.description}</p>
                        )}

                        {/* Meta row */}
                        <div className="flex items-center justify-between mt-3 pt-3 border-t border-neutral-100">
                          {/* Avatar */}
                          <div className="flex items-center gap-1.5">
                            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 text-white flex items-center justify-center text-[10px] font-black border-2 border-white shadow-sm">
                              {task.assignedTo?.name?.charAt(0) || 'U'}
                            </div>
                            <span className="text-xs text-neutral-500 font-medium truncate max-w-[80px]">{task.assignedTo?.name || 'Unassigned'}</span>
                          </div>

                          {/* Deadline */}
                          <div className={`flex items-center gap-1 text-xs font-semibold ${isOverdue ? 'text-rose-600' : 'text-neutral-400'}`}>
                            {isOverdue ? <AlertCircle className="w-3.5 h-3.5" /> : <Calendar className="w-3.5 h-3.5" />}
                            {task.deadline ? format(parseISO(task.deadline), 'MMM d') : 'No date'}
                          </div>
                        </div>

                        {/* Status switcher */}
                        <div className="mt-3">
                          <select
                            value={task.status}
                            onChange={(e) => handleStatusChange(task._id, e.target.value)}
                            className="w-full text-xs border border-neutral-200 rounded-lg py-1.5 px-2.5 bg-neutral-50 text-neutral-600 outline-none hover:bg-white cursor-pointer font-semibold transition-colors"
                          >
                            <option value="Todo">→ To Do</option>
                            <option value="In Progress">→ In Progress</option>
                            <option value="Done">→ Mark Done ✓</option>
                          </select>
                        </div>
                      </div>
                    );
                  })}

                  {colTasks.length === 0 && (
                    <div className="border-2 border-dashed border-neutral-200 rounded-xl p-8 text-center">
                      <ColIcon className="w-8 h-8 text-neutral-300 mx-auto mb-2" />
                      <p className="text-sm text-neutral-400 font-semibold">No tasks here</p>
                      <p className="text-xs text-neutral-300 mt-1">Add a task or move one here</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Create Task Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Task">
        <form onSubmit={handleCreateTask} className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-neutral-700 mb-1.5">Task Title <span className="text-rose-500">*</span></label>
            <input
              type="text" required
              className="w-full border border-neutral-200 rounded-xl px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-primary-500 outline-none transition-all"
              placeholder="What needs to be done?"
              value={newTask.title}
              onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-neutral-700 mb-1.5">Description</label>
            <textarea
              rows={3}
              className="w-full border border-neutral-200 rounded-xl px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-primary-500 outline-none resize-none transition-all"
              placeholder="Add more context..."
              value={newTask.description}
              onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-neutral-700 mb-1.5">Project <span className="text-rose-500">*</span></label>
              <select
                required
                className="w-full border border-neutral-200 rounded-xl px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-primary-500 outline-none"
                value={newTask.project}
                onChange={(e) => setNewTask({ ...newTask, project: e.target.value })}
              >
                <option value="" disabled>Select project</option>
                {projects.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-neutral-700 mb-1.5">Assign To <span className="text-rose-500">*</span></label>
              <select
                required
                className="w-full border border-neutral-200 rounded-xl px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-primary-500 outline-none"
                value={newTask.assignedTo}
                onChange={(e) => setNewTask({ ...newTask, assignedTo: e.target.value })}
              >
                <option value="" disabled>Select user</option>
                {assignableUsers.map(u => <option key={u._id} value={u._id}>{u.name}</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-sm font-bold text-neutral-700 mb-1.5">Deadline <span className="text-rose-500">*</span></label>
              <input
                type="date" required
                className="w-full border border-neutral-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-primary-500 outline-none"
                value={newTask.deadline}
                onChange={(e) => setNewTask({ ...newTask, deadline: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-neutral-700 mb-1.5">Priority</label>
              <select
                className="w-full border border-neutral-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-primary-500 outline-none"
                value={newTask.priority}
                onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
              >
                <option value="High">🔴 High</option>
                <option value="Medium">🟡 Medium</option>
                <option value="Low">🔵 Low</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-neutral-700 mb-1.5">Status</label>
              <select
                className="w-full border border-neutral-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-primary-500 outline-none"
                value={newTask.status}
                onChange={(e) => setNewTask({ ...newTask, status: e.target.value })}
              >
                <option value="Todo">To Do</option>
                <option value="In Progress">In Progress</option>
                <option value="Done">Done</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-neutral-100">
            <Button type="button" variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit">Create Task</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
