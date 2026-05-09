import Task from '../models/Task.js';
import Project from '../models/Project.js';

export const getTasks = async (req, res) => {
  try {
    const { projectId, status, assignedTo } = req.query;
    
    // Build query
    const query = {};
    if (projectId) query.project = projectId;
    if (status) query.status = status;
    if (assignedTo) query.assignedTo = assignedTo;

    // If not admin, limit to tasks in projects the user is part of, or assigned directly to user
    if (req.user.role !== 'Admin') {
      const projects = await Project.find({
        $or: [{ owner: req.user._id }, { members: req.user._id }],
      }).select('_id');
      const projectIds = projects.map(p => p._id);
      
      // If user provided a projectId, ensure they have access
      if (projectId && !projectIds.some(id => id.toString() === projectId)) {
        return res.status(403).json({ message: 'Not authorized for this project' });
      }

      query.$or = [
        { project: { $in: projectIds } },
        { assignedTo: req.user._id }
      ];
    }

    const tasks = await Task.find(query)
      .populate('project', 'name')
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name');
    
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createTask = async (req, res) => {
  try {
    const { title, description, project, assignedTo, status, deadline, priority } = req.body;
    
    const projectExists = await Project.findById(project);
    if (!projectExists) return res.status(404).json({ message: 'Project not found' });

    if (projectExists.owner.toString() !== req.user._id.toString() && req.user.role !== 'Admin') {
      return res.status(403).json({ message: 'Not authorized to create task in this project' });
    }

    const task = await Task.create({
      title,
      description,
      project,
      assignedTo,
      status,
      deadline,
      priority: priority || 'Medium',
      createdBy: req.user._id,
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { title, description, assignedTo, status, deadline } = req.body;
    const task = await Task.findById(req.params.id);

    if (!task) return res.status(404).json({ message: 'Task not found' });

    // Check if user is assigned, or admin/project owner
    const isAssigned = task.assignedTo && task.assignedTo.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'Admin';
    const project = await Project.findById(task.project);
    const isOwner = project && project.owner.toString() === req.user._id.toString();

    if (!isAssigned && !isAdmin && !isOwner) {
      return res.status(403).json({ message: 'Not authorized to update this task' });
    }

    task.title = title || task.title;
    task.description = description !== undefined ? description : task.description;
    task.assignedTo = assignedTo || task.assignedTo;
    task.status = status || task.status;
    task.deadline = deadline || task.deadline;

    const updatedTask = await task.save();
    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) return res.status(404).json({ message: 'Task not found' });

    const project = await Project.findById(task.project);
    const isAdmin = req.user.role === 'Admin';
    const isOwner = project && project.owner.toString() === req.user._id.toString();

    if (!isAdmin && !isOwner) {
      return res.status(403).json({ message: 'Not authorized to delete this task' });
    }

    await task.deleteOne();
    res.json({ message: 'Task removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
