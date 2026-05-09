import { useEffect, useState } from 'react';
import { useAuthStore } from '../store/authStore';
import api from '../api/axios';
import { Plus, Users, LayoutGrid } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { useNavigate } from 'react-router-dom';

export default function ProjectView() {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProject, setNewProject] = useState({ name: '', description: '' });

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const { data } = await api.get('/projects');
      setProjects(data);
    } catch (error) {
      console.error('Failed to fetch projects', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    try {
      await api.post('/projects', newProject);
      setIsModalOpen(false);
      setNewProject({ name: '', description: '' });
      fetchProjects();
    } catch (error) {
      console.error('Failed to create project', error);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h2 className="text-2xl font-bold text-neutral-900 tracking-tight">Projects</h2>
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
              user?.role === 'Admin'
                ? 'bg-emerald-100 text-emerald-700'
                : 'bg-blue-100 text-blue-700'
            }`}>
              {user?.role === 'Admin' ? '🛡️ Admin' : '👤 Member'}
            </span>
          </div>
          <p className="text-sm text-neutral-500">
            {user?.role === 'Admin'
              ? 'Create and manage your team workspaces below.'
              : 'Projects you have been added to will appear here.'}
          </p>
        </div>
        {user?.role === 'Admin' && (
          <Button onClick={() => setIsModalOpen(true)} className="gap-2 shadow-md shadow-primary-500/20">
            <Plus className="w-4 h-4" />
            New Project
          </Button>
        )}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <Card key={i} className="p-6 animate-pulse h-48">
              <div className="h-6 w-3/4 bg-neutral-200 rounded mb-4"></div>
              <div className="h-4 w-full bg-neutral-100 rounded mb-2"></div>
              <div className="h-4 w-2/3 bg-neutral-100 rounded"></div>
            </Card>
          ))}
        </div>
      ) : projects.length === 0 ? (
        <Card className="flex flex-col items-center justify-center py-16 text-center">
          <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-5 ${
            user?.role === 'Admin' ? 'bg-primary-50' : 'bg-neutral-100'
          }`}>
            <LayoutGrid className={`w-10 h-10 ${user?.role === 'Admin' ? 'text-primary-400' : 'text-neutral-400'}`} />
          </div>
          <h3 className="text-xl font-bold text-neutral-900 mb-2">No projects yet</h3>
          {user?.role === 'Admin' ? (
            <>
              <p className="text-neutral-500 max-w-xs mt-1 mb-6 text-sm leading-relaxed">
                You're an Admin! Click below to create your first project and start organizing tasks.
              </p>
              <Button onClick={() => setIsModalOpen(true)} className="gap-2 px-6">
                <Plus className="w-4 h-4" />
                Create Your First Project
              </Button>
            </>
          ) : (
            <>
              <p className="text-neutral-500 max-w-xs mt-1 mb-5 text-sm leading-relaxed">
                You haven't been added to any projects yet.
              </p>
              <div className="flex items-start gap-3 text-sm bg-amber-50 border border-amber-200 text-amber-700 px-5 py-4 rounded-2xl max-w-sm">
                <span className="text-lg">⚠️</span>
                <div className="text-left">
                  <p className="font-bold mb-0.5">Action Required</p>
                  <p className="text-xs leading-relaxed">Only <strong>Admins</strong> can create projects. Ask your workspace Admin to create a project and add you as a member.</p>
                </div>
              </div>
            </>
          )}
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Card key={project._id} className="p-6 hover:shadow-md transition-all group flex flex-col h-full">
              <div className="flex-1">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-bold text-neutral-900 group-hover:text-primary-600 transition-colors line-clamp-1">{project.name}</h3>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                    project.owner._id === user?._id ? 'bg-primary-50 text-primary-700' : 'bg-neutral-100 text-neutral-600'
                  }`}>
                    {project.owner._id === user?._id ? 'Owner' : 'Member'}
                  </span>
                </div>
                <p className="text-neutral-500 text-sm line-clamp-2 leading-relaxed">
                  {project.description || 'No description provided.'}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-neutral-600">
                  <Users className="w-4 h-4 text-neutral-400" />
                  <span className="font-medium">{project.members.length} Members</span>
                </div>
                <Button variant="ghost" className="text-xs px-3 py-1 h-auto" onClick={() => navigate(`/tasks?project=${project._id}`)}>View Tasks</Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Project">
        <form onSubmit={handleCreateProject} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Project Name</label>
            <input
              type="text"
              required
              className="w-full border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              value={newProject.name}
              placeholder="e.g. Website Redesign"
              onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Description</label>
            <textarea
              rows={3}
              className="w-full border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none resize-none"
              value={newProject.description}
              placeholder="Brief description of the project..."
              onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
            />
          </div>
          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-neutral-100">
            <Button type="button" variant="ghost" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Create Project
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
