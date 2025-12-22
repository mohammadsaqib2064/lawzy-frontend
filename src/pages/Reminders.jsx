import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { collection, onSnapshot } from 'firebase/firestore';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Textarea from '../components/ui/Textarea';
import Badge from '../components/ui/Badge';
import { useToast } from '../components/ui/Toast';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase';
import { formatDateString } from '../utils/dateFormat';
import { Plus, Search, Calendar, Clock, Edit, Trash2, List, Grid, AlertTriangle } from 'lucide-react';
import { validateLength, validateDate, validateTime, LIMITS } from '../utils/validation';
import api from '../utils/api';

export default function Reminders() {
  const { showToast } = useToast();
  const { user, preferences } = useAuth();
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingReminder, setEditingReminder] = useState(null);
  const [viewMode, setViewMode] = useState('list');
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    time: '',
    priority: 'medium',
    description: '',
    status: 'upcoming',
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  
  // Fetch reminders from Firestore (Hybrid Model - Read from Firestore, Write via API)
  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    const remindersRef = collection(db, 'users', user.uid, 'reminders');
    const unsubscribe = onSnapshot(remindersRef, (snapshot) => {
      const remindersData = snapshot.docs.map(doc => {
        const data = doc.data();
        
        // Backward compatibility: Extract date/time from dueDate if not present
        let date = data.date;
        let time = data.time;
        let status = data.status;
        
        if (!date && data.dueDate) {
          const dueDate = data.dueDate?.toDate ? data.dueDate.toDate() : new Date(data.dueDate);
          date = dueDate.toISOString().split('T')[0];
        }
        
        if (!time && data.dueDate) {
          const dueDate = data.dueDate?.toDate ? data.dueDate.toDate() : new Date(data.dueDate);
          time = dueDate.toTimeString().slice(0, 5);
        }
        
        if (!status) {
          status = data.completed ? 'completed' : 'upcoming';
        }
        
        return {
          id: doc.id,
          ...data,
          date: date || '',
          time: time || '',
          status: status,
        };
      });
      
      // Sort by date and time
      const sortedReminders = remindersData.sort((a, b) => {
        if (a.date !== b.date) {
          return new Date(a.date || 0) - new Date(b.date || 0);
        }
        return (a.time || '').localeCompare(b.time || '');
      });
      setReminders(sortedReminders);
      setLoading(false);
    }, (error) => {
      console.error('Error fetching reminders:', error);
      showToast('Error loading reminders', 'error');
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user, showToast]);

  // Filtered and sorted reminders - memoized
  const filteredReminders = useMemo(() => {
    return reminders
      .filter(reminder => {
        const matchesSearch = reminder.title.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesSearch;
      })
      .sort((a, b) => {
        if (a.date !== b.date) return new Date(a.date || 0) - new Date(b.date || 0);
        return (a.time || '').localeCompare(b.time || '');
      });
  }, [reminders, searchTerm]);
  
  const validateField = (name, value) => {
    let error = '';
    switch (name) {
      case 'title':
        error = validateLength(value, LIMITS.TITLE.min, LIMITS.TITLE.max, 'Reminder title');
        break;
      case 'date':
        error = validateDate(value, 'Date');
        break;
      case 'time':
        error = validateTime(value, 'Time');
        break;
      case 'description':
        if (value && value.length > LIMITS.DESCRIPTION.max) {
          error = `Description must be no more than ${LIMITS.DESCRIPTION.max} characters`;
        }
        break;
      default:
        break;
    }
    return error;
  };
  
  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched({ ...touched, [name]: true });
    const error = validateField(name, value);
    setErrors({ ...errors, [name]: error });
  };
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Apply character limits
    let newValue = value;
    if (name === 'title' && value.length > LIMITS.TITLE.max) {
      newValue = value.slice(0, LIMITS.TITLE.max);
    } else if (name === 'description' && value.length > LIMITS.DESCRIPTION.max) {
      newValue = value.slice(0, LIMITS.DESCRIPTION.max);
    }
    
    setFormData({ ...formData, [name]: newValue });
    
    // Clear error when user starts typing
    if (errors[name] && touched[name]) {
      const error = validateField(name, newValue);
      setErrors({ ...errors, [name]: error });
    }
  };
  
  const validateForm = () => {
    const newErrors = {};
    newErrors.title = validateLength(formData.title, LIMITS.TITLE.min, LIMITS.TITLE.max, 'Reminder title');
    newErrors.date = validateDate(formData.date, 'Date');
    newErrors.time = validateTime(formData.time, 'Time');
    if (formData.description && formData.description.length > LIMITS.DESCRIPTION.max) {
      newErrors.description = `Description must be no more than ${LIMITS.DESCRIPTION.max} characters`;
    }
    
    setErrors(newErrors);
    setTouched({ title: true, date: true, time: true, description: true });
    
    return !Object.values(newErrors).some(error => error);
  };
  
  const handleOpenModal = (reminder = null) => {
    if (reminder) {
      setEditingReminder(reminder);
      setFormData({
        title: reminder.title || '',
        date: reminder.date || '',
        time: reminder.time || '',
        priority: reminder.priority || 'medium',
        description: reminder.description || '',
        status: reminder.status || 'upcoming',
      });
    } else {
      setEditingReminder(null);
      setFormData({
        title: '',
        date: '',
        time: '',
        priority: 'medium',
        description: '',
        status: 'upcoming',
      });
    }
    setErrors({});
    setTouched({});
    setIsModalOpen(true);
  };
  
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingReminder(null);
    setFormData({
      title: '',
      date: '',
      time: '',
      priority: 'medium',
      description: '',
      status: 'upcoming',
    });
    setErrors({});
    setTouched({});
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      showToast('Please fix the errors in the form', 'error');
      return;
    }
    
    // Combine date and time for dueDate
    const dueDate = formData.date && formData.time 
      ? new Date(`${formData.date}T${formData.time}`).toISOString()
      : new Date().toISOString();

    const reminderData = {
      title: formData.title,
      description: formData.description || '',
      date: formData.date,
      time: formData.time,
      dueDate: dueDate,
      priority: formData.priority,
      status: formData.status,
      completed: formData.status === 'completed',
    };

    if (editingReminder) {
      // Optimistic update: Update reminder in UI immediately
      const updatedReminder = { ...editingReminder, ...reminderData };
      setReminders(prevReminders => prevReminders.map(r => r.id === editingReminder.id ? updatedReminder : r));
      handleCloseModal();
      showToast('Updating reminder...', 'info');
      
      try {
        await api.reminders.update(editingReminder.id, reminderData);
        showToast('Reminder updated successfully', 'success');
      } catch (error) {
        console.error('Error updating reminder:', error);
        // Rollback optimistic update on error using functional update
        setReminders(prevReminders => prevReminders.map(r => r.id === editingReminder.id ? editingReminder : r));
        showToast(error.message || 'Error updating reminder', 'error');
      }
    } else {
      // Optimistic update: Add reminder to UI immediately with temporary ID
      const tempId = `temp-${Date.now()}`;
      const newReminder = { id: tempId, ...reminderData };
      setReminders(prevReminders => [...prevReminders, newReminder].sort((a, b) => {
        if (a.date !== b.date) {
          return new Date(a.date || 0) - new Date(b.date || 0);
        }
        return (a.time || '').localeCompare(b.time || '');
      }));
      handleCloseModal();
      showToast('Creating reminder...', 'info');
      
      try {
        const response = await api.reminders.create(reminderData);
        const createdReminder = response.data?.reminder || { id: response.data?.id || tempId, ...reminderData };
        // Replace temporary reminder with real one using functional update
        setReminders(prevReminders => prevReminders.map(r => r.id === tempId ? createdReminder : r).sort((a, b) => {
          if (a.date !== b.date) {
            return new Date(a.date || 0) - new Date(b.date || 0);
          }
          return (a.time || '').localeCompare(b.time || '');
        }));
        showToast('Reminder created successfully', 'success');
      } catch (error) {
        console.error('Error creating reminder:', error);
        // Rollback optimistic update on error using functional update
        setReminders(prevReminders => prevReminders.filter(r => r.id !== tempId));
        showToast(error.message || 'Error creating reminder', 'error');
      }
    }
  };
  
  const handleToggleStatus = async (id) => {
    let reminder = null;
    setReminders(prevReminders => {
      reminder = prevReminders.find(r => r.id === id);
      if (!reminder) return prevReminders;
      
      const newStatus = reminder.status === 'completed' ? 'upcoming' : 'completed';
      const updatedReminder = { ...reminder, status: newStatus, completed: newStatus === 'completed' };
      return prevReminders.map(r => r.id === id ? updatedReminder : r);
    });
    
    if (!reminder) return;
    
    const newStatus = reminder.status === 'completed' ? 'upcoming' : 'completed';
    
    try {
      await api.reminders.update(id, {
        status: newStatus,
        completed: newStatus === 'completed',
      });
      showToast(`Reminder marked as ${newStatus}`, 'success');
    } catch (error) {
      console.error('Error toggling reminder status:', error);
      // Rollback optimistic update on error using functional update
      setReminders(prevReminders => prevReminders.map(r => r.id === id ? reminder : r));
      showToast(error.message || 'Error updating reminder status', 'error');
    }
  };

  const handleDeleteClick = (id) => {
    setItemToDelete(id);
    setShowDeleteModal(true);
  };
  
  const handleDeleteConfirm = async () => {
    if (!itemToDelete) return;
    
    // Optimistic update: Remove reminder from UI immediately using functional update
    let reminderToDelete = null;
    setReminders(prevReminders => {
      reminderToDelete = prevReminders.find(r => r.id === itemToDelete);
      return prevReminders.filter(r => r.id !== itemToDelete);
    });
    
    try {
      await api.reminders.delete(itemToDelete);
      showToast('Reminder deleted successfully', 'success');
      setShowDeleteModal(false);
      setItemToDelete(null);
    } catch (error) {
      console.error('Error deleting reminder:', error);
      // Rollback optimistic update on error using functional update
      if (reminderToDelete) {
        setReminders(prevReminders => [...prevReminders, reminderToDelete].sort((a, b) => {
          if (a.date !== b.date) {
            return new Date(a.date || 0) - new Date(b.date || 0);
          }
          return (a.time || '').localeCompare(b.time || '');
        }));
      }
      // Only show error if it's not a "not found" error (reminder might already be deleted)
      if (!error.message?.includes('not found') && !error.message?.includes('Not Found')) {
        showToast(error.message || 'Error deleting reminder', 'error');
      } else {
        // Reminder already deleted, just close modal
        showToast('Reminder already deleted', 'info');
        setShowDeleteModal(false);
        setItemToDelete(null);
      }
    }
  };
  
  const getPriorityBadge = (priority) => {
    const variants = {
      high: 'error',
      medium: 'warning',
      low: 'default',
    };
    return variants[priority] || 'default';
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-end"></div>
          <p className="mt-2 text-sm text-gray-600">Loading reminders...</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-text-dark mb-1">Reminders</h1>
          <p className="text-sm sm:text-base text-gray-600">Manage your reminders and deadlines</p>
        </div>
        <div className="flex gap-2 sm:gap-3">
          <div className="flex rounded-lg border border-gray-300 overflow-hidden bg-white">
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 sm:px-4 py-2 transition-colors ${
                viewMode === 'list' 
                  ? 'bg-primary-end text-white' 
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              <List size={16} className="sm:w-[18px] sm:h-[18px]" />
            </button>
            <button
              onClick={() => setViewMode('calendar')}
              className={`px-3 sm:px-4 py-2 transition-colors ${
                viewMode === 'calendar' 
                  ? 'bg-primary-end text-white' 
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Calendar size={16} className="sm:w-[18px] sm:h-[18px]" />
            </button>
          </div>
          <Button onClick={() => handleOpenModal()} className="flex items-center gap-2 text-sm sm:text-base">
            <Plus size={16} className="sm:w-[18px] sm:h-[18px]" />
            <span className="hidden sm:inline">New Reminder</span>
            <span className="sm:hidden">New</span>
          </Button>
        </div>
      </div>
      
      {/* Filters */}
      <Card>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search reminders..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus-ring focus:border-primary-end bg-white"
            />
          </div>
        </div>
      </Card>
      
      {/* List View - Desktop Table */}
      {viewMode === 'list' && (
        <>
          <Card className="overflow-hidden p-0 hidden md:block">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left py-3 sm:py-4 px-4 sm:px-6 font-semibold text-xs sm:text-sm text-gray-700 uppercase tracking-wider">
                      Title
                    </th>
                    <th className="text-left py-3 sm:py-4 px-4 sm:px-6 font-semibold text-xs sm:text-sm text-gray-700 uppercase tracking-wider">
                      Date & Time
                    </th>
                    <th className="text-left py-3 sm:py-4 px-4 sm:px-6 font-semibold text-xs sm:text-sm text-gray-700 uppercase tracking-wider">
                      Priority
                    </th>
                    <th className="text-left py-3 sm:py-4 px-4 sm:px-6 font-semibold text-xs sm:text-sm text-gray-700 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="text-right py-3 sm:py-4 px-4 sm:px-6 font-semibold text-xs sm:text-sm text-gray-700 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-100">
                  {filteredReminders.length > 0 ? (
                    filteredReminders.map((reminder, index) => (
                      <motion.tr
                        key={reminder.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: index * 0.05 }}
                        className={`hover:bg-gray-50 transition-colors ${
                          reminder.status === 'completed' ? 'opacity-60' : ''
                        }`}
                      >
                        <td className="py-3 sm:py-4 px-4 sm:px-6">
                          <p className="font-semibold text-sm sm:text-base text-text-dark">{reminder.title}</p>
                          {reminder.description && (
                            <p className="text-xs sm:text-sm text-gray-600 mt-1 line-clamp-1">{reminder.description}</p>
                          )}
                        </td>
                        <td className="py-3 sm:py-4 px-4 sm:px-6">
                          <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-700">
                            <Calendar size={12} className="sm:w-3.5 sm:h-3.5 text-gray-400 flex-shrink-0" />
                            <span className="font-medium">{reminder.date ? formatDateString(reminder.date, preferences.dateFormat) : 'N/A'}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600 mt-1">
                            <Clock size={12} className="sm:w-3.5 sm:h-3.5 text-gray-400 flex-shrink-0" />
                            <span>{reminder.time || 'N/A'}</span>
                          </div>
                        </td>
                        <td className="py-3 sm:py-4 px-4 sm:px-6">
                          <Badge variant={getPriorityBadge(reminder.priority)}>
                            {reminder.priority}
                          </Badge>
                        </td>
                        <td className="py-3 sm:py-4 px-4 sm:px-6">
                          <button
                            onClick={() => handleToggleStatus(reminder.id)}
                            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                              reminder.status === 'completed'
                                ? 'bg-status-success/20 text-status-success hover:bg-status-success/30'
                                : 'bg-status-warning/20 text-status-warning hover:bg-status-warning/30'
                            }`}
                          >
                            {reminder.status}
                          </button>
                        </td>
                        <td className="py-3 sm:py-4 px-4 sm:px-6">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => handleOpenModal(reminder)}
                              className="p-1.5 sm:p-2 rounded-lg hover:bg-primary-end/10 transition-colors group"
                              title="Edit reminder"
                            >
                              <Edit size={16} className="sm:w-[18px] sm:h-[18px] text-primary-end group-hover:text-primary-start transition-colors" />
                            </button>
                            <button
                              onClick={() => handleDeleteClick(reminder.id)}
                              className="p-1.5 sm:p-2 rounded-lg hover:bg-status-error/10 transition-colors group"
                              title="Delete reminder"
                            >
                              <Trash2 size={16} className="sm:w-[18px] sm:h-[18px] text-status-error" />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="py-12 px-6 text-center">
                        <p className="text-sm sm:text-base text-gray-500">No reminders found</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </Card>

          {/* List View - Mobile Cards */}
          <div className="md:hidden space-y-3">
            {filteredReminders.length > 0 ? (
              filteredReminders.map((reminder, index) => (
                <motion.div
                  key={reminder.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className={`p-4 ${reminder.status === 'completed' ? 'opacity-60' : ''}`}>
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-base text-text-dark mb-1 break-words">{reminder.title}</h3>
                        {reminder.description && (
                          <p className="text-sm text-gray-600 mb-2 line-clamp-2">{reminder.description}</p>
                        )}
                      </div>
                      <Badge variant={getPriorityBadge(reminder.priority)} className="ml-2 flex-shrink-0">
                        {reminder.priority}
                      </Badge>
                    </div>
                    
                    <div className="space-y-2 mb-3">
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <Calendar size={14} className="text-gray-400 flex-shrink-0" />
                        <span className="font-medium">{reminder.date ? formatDateString(reminder.date, preferences.dateFormat) : 'N/A'}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <Clock size={14} className="text-gray-400 flex-shrink-0" />
                        <span>{reminder.time || 'N/A'}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
                      <button
                        onClick={() => handleToggleStatus(reminder.id)}
                        className={`flex-1 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                          reminder.status === 'completed'
                            ? 'bg-status-success/20 text-status-success hover:bg-status-success/30'
                            : 'bg-status-warning/20 text-status-warning hover:bg-status-warning/30'
                        }`}
                      >
                        {reminder.status === 'completed' ? 'Mark Upcoming' : 'Mark Complete'}
                      </button>
                      <button
                        onClick={() => handleOpenModal(reminder)}
                        className="p-2 rounded-lg hover:bg-primary-end/10 transition-colors"
                        title="Edit reminder"
                      >
                        <Edit size={18} className="text-primary-end" />
                      </button>
                      <button
                        onClick={() => handleDeleteClick(reminder.id)}
                        className="p-2 rounded-lg hover:bg-status-error/10 transition-colors"
                        title="Delete reminder"
                      >
                        <Trash2 size={18} className="text-status-error" />
                      </button>
                    </div>
                  </Card>
                </motion.div>
              ))
            ) : (
              <Card className="p-8 text-center">
                <p className="text-gray-500">No reminders found</p>
              </Card>
            )}
          </div>
        </>
      )}
      
      {/* Calendar View */}
      {viewMode === 'calendar' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredReminders.length > 0 ? (
            filteredReminders.map((reminder, index) => (
              <motion.div
                key={reminder.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className={`h-full flex flex-col ${reminder.status === 'completed' ? 'opacity-60' : ''}`}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-2.5 rounded-xl bg-gradient-to-br from-primary-start/10 to-primary-end/10">
                      <Calendar size={20} className="text-primary-end" />
                    </div>
                    <Badge variant={getPriorityBadge(reminder.priority)}>
                      {reminder.priority}
                    </Badge>
                  </div>
                  
                  <h3 className="font-semibold text-base sm:text-lg text-text-dark mb-2 break-words">{reminder.title}</h3>
                  
                  {reminder.description && (
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">{reminder.description}</p>
                  )}
                  
                  <div className="space-y-2 mb-4 text-sm flex-1">
                    <div className="flex items-center gap-2 text-gray-700">
                      <Calendar size={14} className="text-gray-400 flex-shrink-0" />
                      <span className="font-medium">{reminder.date ? formatDateString(reminder.date, preferences.dateFormat) : 'N/A'}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <Clock size={14} className="text-gray-400 flex-shrink-0" />
                      <span className="font-medium">{reminder.time || 'N/A'}</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-2 pt-4 border-t border-gray-200">
                    <button
                      onClick={() => handleToggleStatus(reminder.id)}
                      className={`flex-1 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                        reminder.status === 'completed'
                          ? 'bg-status-success/20 text-status-success hover:bg-status-success/30'
                          : 'bg-status-warning/20 text-status-warning hover:bg-status-warning/30'
                      }`}
                    >
                      {reminder.status === 'completed' ? 'Mark Upcoming' : 'Mark Complete'}
                    </button>
                    <button
                      onClick={() => handleOpenModal(reminder)}
                      className="p-2 rounded-lg hover:bg-primary-end/10 transition-colors group"
                      title="Edit reminder"
                    >
                      <Edit size={16} className="text-primary-end group-hover:text-primary-start transition-colors" />
                    </button>
                    <button
                      onClick={() => handleDeleteClick(reminder.id)}
                      className="p-2 rounded-lg hover:bg-status-error/10 transition-colors group"
                      title="Delete reminder"
                    >
                      <Trash2 size={16} className="text-status-error" />
                    </button>
                  </div>
                </Card>
              </motion.div>
            ))
          ) : (
            <div className="col-span-full py-12 text-center">
              <p className="text-gray-500">No reminders found</p>
            </div>
          )}
        </div>
      )}
      
      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingReminder ? 'Edit Reminder' : 'Create New Reminder'}
        size="md"
      >
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <Input
            label="Title"
            type="text"
            name="title"
            placeholder="Enter reminder title"
            value={formData.title}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.title ? errors.title : ''}
            required
            maxLength={LIMITS.TITLE.max}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Date"
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              onBlur={handleBlur}
              onClick={(e) => e.stopPropagation()}
              onFocus={(e) => e.stopPropagation()}
              error={touched.date ? errors.date : ''}
              required
            />
            <Input
              label="Time"
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              onBlur={handleBlur}
              onClick={(e) => e.stopPropagation()}
              onFocus={(e) => e.stopPropagation()}
              error={touched.time ? errors.time : ''}
              required
            />
          </div>
          <Select
            label="Priority"
            name="priority"
            value={formData.priority}
            onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </Select>
          <Textarea
            label="Description"
            name="description"
            rows={3}
            placeholder="Enter reminder description"
            value={formData.description}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.description ? errors.description : ''}
            maxLength={LIMITS.DESCRIPTION.max}
          />
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button type="submit" className="flex-1">Save Reminder</Button>
            <Button type="button" variant="outline" onClick={handleCloseModal} className="flex-1">
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
      
      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false);
          setItemToDelete(null);
        }}
        title="Confirm Delete"
        size="sm"
      >
        <div className="space-y-5">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-status-error/10 flex items-center justify-center">
              <AlertTriangle size={24} className="text-status-error" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-text-dark mb-2">Are you sure you want to delete this reminder?</h3>
              <p className="text-sm text-gray-600">
                This action cannot be undone. The reminder will be permanently deleted.
              </p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button
              type="button"
              onClick={handleDeleteConfirm}
              className="flex-1 flex items-center justify-center gap-2 bg-status-error hover:bg-status-error/90 text-white"
            >
              <Trash2 size={18} />
              Yes, Delete
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setShowDeleteModal(false);
                setItemToDelete(null);
              }}
              className="flex-1"
            >
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
