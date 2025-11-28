import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Tasks.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Other',
    priority: 'Medium',
    status: 'Pending',
    dueDate: ''
  });


  useEffect(() => {
    fetchTasks();
  }, []);

  const getToken = () => localStorage.getItem('token');

  const fetchTasks = async () => {
    try {
      const response = await axios.get(`${API_URL}/tasks`, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      setTasks(response.data);
    } catch (err) {
      // Error handled silently
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingTask) {
        await axios.put(`${API_URL}/tasks/${editingTask._id}`, formData, {
          headers: { Authorization: `Bearer ${getToken()}` }
        });
      } else {
        await axios.post(`${API_URL}/tasks`, formData, {
          headers: { Authorization: `Bearer ${getToken()}` }
        });
      }
      resetForm();
      fetchTasks();
    } catch (err) {
      // Error handled silently
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setFormData({
      title: task.title,
      description: task.description || '',
      category: task.category,
      priority: task.priority,
      status: task.status,
      dueDate: task.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : ''
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;

    try {
      await axios.delete(`${API_URL}/tasks/${id}`, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      fetchTasks();
    } catch (err) {
      setError('Failed to delete task');
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      category: 'Other',
      priority: 'Medium',
      status: 'Pending',
      dueDate: ''
    });
    setEditingTask(null);
    setShowForm(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'In Progress': 
        return { background: '#DDE8FF', text: '#4A6FA5' };
      case 'Completed': 
        return { background: '#E7DBF5', text: '#7A5BA6' };
      default: 
        return { background: '#F1F5F9', text: '#64748B' };
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': 
        return { background: '#FFE0E0', text: '#E63946' };
      case 'Medium': 
        return { background: '#FEF3C7', text: '#D97706' };
      default: 
        return { background: '#E7DBF5', text: '#7A5BA6' };
    }
  };

  if (loading) {
    return <div className="loading">Loading tasks...</div>;
  }

  return (
    <div className="page-container">
      <div className="tasks-header">
        <h1>My Sports Tasks</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn btn-primary">
          {showForm ? 'Cancel' : '+ New Task'}
        </button>
      </div>

      {showForm && (
        <div className="card task-form-card">
          <h2>{editingTask ? 'Edit Task' : 'Create New Task'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="title">Title *</label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                placeholder="e.g., Morning Run"
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Add details about this task..."
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="category">Category</label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                >
                  <option value="Training">Training</option>
                  <option value="Match">Match</option>
                  <option value="Equipment">Equipment</option>
                  <option value="Nutrition">Nutrition</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="priority">Priority</label>
                <select
                  id="priority"
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="status">Status</label>
                <select
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="dueDate">Due Date</label>
                <input
                  type="date"
                  id="dueDate"
                  name="dueDate"
                  value={formData.dueDate}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                {editingTask ? 'Update Task' : 'Create Task'}
              </button>
              <button type="button" onClick={resetForm} className="btn btn-secondary">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {tasks.length === 0 ? (
        <div className="empty-state">
          <h3>No tasks yet</h3>
          <p>Create your first sports task to get started!</p>
        </div>
      ) : (
        <div className="tasks-grid">
          {tasks.map(task => (
            <div key={task._id} className="task-card">
              <div className="task-header">
                <h3>{task.title}</h3>
                <div className="task-actions">
                  <button onClick={() => handleEdit(task)} className="btn-icon" title="Edit">
                    Edit
                  </button>
                  <button onClick={() => handleDelete(task._id)} className="btn-icon" title="Delete">
                    Delete
                  </button>
                </div>
              </div>
              
              {task.description && (
                <p className="task-description">{task.description}</p>
              )}
              
              <div className="task-meta">
                <span className="task-badge category">{task.category}</span>
                <span 
                  className="task-badge priority" 
                  style={{ 
                    backgroundColor: getPriorityColor(task.priority).background,
                    color: getPriorityColor(task.priority).text
                  }}
                >
                  {task.priority}
                </span>
                <span 
                  className="task-badge status" 
                  style={{ 
                    backgroundColor: getStatusColor(task.status).background,
                    color: getStatusColor(task.status).text
                  }}
                >
                  {task.status}
                </span>
              </div>
              
              {task.dueDate && (
                <div className="task-date">
                  Due: {new Date(task.dueDate).toLocaleDateString()}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Tasks;

