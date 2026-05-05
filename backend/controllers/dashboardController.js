import Task from '../models/Task.js';
import Project from '../models/Project.js';

export const getStats = async (req, res) => {
  try {
    const today = new Date();
    let query = {};

    if (req.user.role !== 'Admin') {
      const projects = await Project.find({
        $or: [{ owner: req.user._id }, { members: req.user._id }],
      }).select('_id');
      const projectIds = projects.map(p => p._id);
      
      query.$or = [
        { project: { $in: projectIds } },
        { assignedTo: req.user._id }
      ];
    }

    const totalTasks = await Task.countDocuments(query);
    const completedTasks = await Task.countDocuments({ ...query, status: 'Done' });
    const pendingTasks = await Task.countDocuments({ ...query, status: { $ne: 'Done' } });
    const overdueTasks = await Task.countDocuments({ ...query, status: { $ne: 'Done' }, deadline: { $lt: today } });

    res.json({
      totalTasks,
      completedTasks,
      pendingTasks,
      overdueTasks,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
