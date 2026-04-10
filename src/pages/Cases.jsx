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
import { Plus, Search, Edit, Trash2, Calendar, ArrowUpDown, Briefcase, CheckSquare, X, AlertTriangle, Download, FileText, FileSpreadsheet } from 'lucide-react';
import { validateLength, validateDate, validateTime, LIMITS } from '../utils/validation';
import api from '../utils/api';
import { exportCases } from '../utils/export';

export default function Cases() {
  const { showToast } = useToast();
  const { user, preferences } = useAuth();
  const [cases, setCases] = useState([]);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isTasksModalOpen, setIsTasksModalOpen] = useState(false);
  const [editingCase, setEditingCase] = useState(null);
  const [selectedCase, setSelectedCase] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('title');
  const [sortOrder, setSortOrder] = useState('asc');
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [formData, setFormData] = useState({ 
    title: '', 
    clientName: '', 
    status: 'pending', 
    priority: 'medium', 
    deadline: '', 
    description: '' 
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [createReminder, setCreateReminder] = useState(false);
  const [reminderTime, setReminderTime] = useState('09:00');
  const [reminderTitle, setReminderTitle] = useState('');
  const [reminderDescription, setReminderDescription] = useState('');
  const [reminderErrors, setReminderErrors] = useState({});
  
  // Auto-fill reminder fields when createReminder is checked and deadline is set
  useEffect(() => {
    if (createReminder && formData.deadline && formData.title) {
      // Auto-fill reminder title if not manually edited (use case title directly, no prefix)
      if (!reminderTitle || reminderTitle === formData.title) {
        setReminderTitle(formData.title);
      }
      // Auto-fill reminder description if not manually edited
      if (!reminderDescription || reminderDescription === formData.description) {
        setReminderDescription(formData.description || '');
      }
    } else if (!createReminder) {
      // Clear reminder fields when checkbox is unchecked
      setReminderTitle('');
      setReminderDescription('');
      setReminderErrors({});
    }
  }, [createReminder, formData.deadline, formData.title, formData.description]);
  
  // Fetch cases and clients from Firestore (Hybrid Model - Read from Firestore, Write via API)
  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    // Fetch clients for dropdown
    const clientsRef = collection(db, 'users', user.uid, 'clients');
    const unsubscribeClients = onSnapshot(clientsRef, (snapshot) => {
      setClients(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    }, (error) => {
      console.error('Error fetching clients:', error);
    });

    // Fetch cases
    const casesRef = collection(db, 'users', user.uid, 'cases');
    const unsubscribeCases = onSnapshot(casesRef, (snapshot) => {
      const casesData = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          // Map nextHearingDate to deadline for frontend display
          deadline: data.nextHearingDate || data.deadline || '',
        };
      });
      // Sort by createdAt in memory if available
      const sortedCases = casesData.sort((a, b) => {
        const aTime = a.createdAt?.toMillis?.() || a.createdAt || 0;
        const bTime = b.createdAt?.toMillis?.() || b.createdAt || 0;
        return bTime - aTime;
      });
      setCases(sortedCases);
      setLoading(false);
    }, (error) => {
      console.error('Error fetching cases:', error);
      showToast('Error loading cases', 'error');
      setLoading(false);
    });

    return () => {
      unsubscribeClients();
      unsubscribeCases();
    };
  }, [user, showToast]);

  // Filtered and sorted cases - memoized
  const filteredCases = useMemo(() => {
    return cases
      .filter(caseItem => {
        const matchesSearch = caseItem.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             (caseItem.clientName || '').toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'all' || caseItem.status === statusFilter;
        return matchesSearch && matchesStatus;
      })
      .sort((a, b) => {
        let comparison = 0;
        if (sortBy === 'title') {
          comparison = a.title.localeCompare(b.title);
        } else if (sortBy === 'deadline') {
          comparison = new Date(a.deadline || 0) - new Date(b.deadline || 0);
        } else if (sortBy === 'status') {
          comparison = a.status.localeCompare(b.status);
        }
        return sortOrder === 'asc' ? comparison : -comparison;
      });
  }, [cases, searchTerm, statusFilter, sortBy, sortOrder]);
  
  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };
  
  const validateField = (name, value) => {
    let error = '';
    switch (name) {
      case 'title':
        error = validateLength(value, LIMITS.TITLE.min, LIMITS.TITLE.max, 'Case title');
        break;
      case 'clientName':
        error = validateLength(value, LIMITS.NAME.min, LIMITS.NAME.max, 'Client name');
        break;
      case 'deadline':
        error = validateDate(value, 'Deadline');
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
    } else if (name === 'clientName' && value.length > LIMITS.NAME.max) {
      newValue = value.slice(0, LIMITS.NAME.max);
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
    newErrors.title = validateLength(formData.title, LIMITS.TITLE.min, LIMITS.TITLE.max, 'Case title');
    newErrors.clientName = validateLength(formData.clientName, LIMITS.NAME.min, LIMITS.NAME.max, 'Client name');
    newErrors.deadline = validateDate(formData.deadline, 'Deadline');
    if (formData.description && formData.description.length > LIMITS.DESCRIPTION.max) {
      newErrors.description = `Description must be no more than ${LIMITS.DESCRIPTION.max} characters`;
    }
    
    // Validate reminder fields if createReminder is checked
    const newReminderErrors = {};
    if (createReminder) {
      if (!formData.deadline) {
        newReminderErrors.deadline = 'Deadline is required to create a reminder';
      }
      newReminderErrors.time = validateTime(reminderTime, 'Reminder time');
      if (reminderTitle && reminderTitle.length > LIMITS.TITLE.max) {
        newReminderErrors.title = `Reminder title must be no more than ${LIMITS.TITLE.max} characters`;
      }
      if (reminderDescription && reminderDescription.length > LIMITS.DESCRIPTION.max) {
        newReminderErrors.description = `Reminder description must be no more than ${LIMITS.DESCRIPTION.max} characters`;
      }
    }
    
    setErrors(newErrors);
    setReminderErrors(newReminderErrors);
    setTouched({ title: true, clientName: true, deadline: true, description: true });
    
    const hasCaseErrors = Object.values(newErrors).some(error => error);
    const hasReminderErrors = Object.values(newReminderErrors).some(error => error);
    
    return !hasCaseErrors && !hasReminderErrors;
  };
  
  const handleOpenModal = (caseItem = null) => {
    if (caseItem) {
      setEditingCase(caseItem);
      setFormData({
        title: caseItem.title || '',
        clientName: caseItem.clientName || '',
        status: caseItem.status || 'pending',
        priority: caseItem.priority || 'medium',
        deadline: caseItem.deadline || '',
        description: caseItem.description || ''
      });
    } else {
      setEditingCase(null);
      setFormData({ title: '', clientName: '', status: 'pending', priority: 'medium', deadline: '', description: '' });
    }
    setErrors({});
    setTouched({});
    setIsModalOpen(true);
  };
  
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingCase(null);
    setFormData({ title: '', clientName: '', status: 'pending', priority: 'medium', deadline: '', description: '' });
    setErrors({});
    setTouched({});
    setCreateReminder(false);
    setReminderTime('09:00');
    setReminderTitle('');
    setReminderDescription('');
    setReminderErrors({});
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      showToast('Please fix the errors in the form', 'error');
      return;
    }
    
    // Find clientId from clientName
    const selectedClient = clients.find(c => c.fullName === formData.clientName);
    
    const caseData = {
      title: formData.title,
      clientId: selectedClient?.id || null,
      clientName: formData.clientName || null,
      status: formData.status,
      priority: formData.priority,
      description: formData.description || '',
      nextHearingDate: formData.deadline || null,
    };

    let createdCaseId = null;
    
    if (editingCase) {
      // Optimistic update: Update case in UI immediately
      const updatedCase = { 
        ...editingCase, 
        ...caseData,
        deadline: formData.deadline || editingCase.deadline,
      };
      setCases(prevCases => prevCases.map(c => c.id === editingCase.id ? updatedCase : c));
      handleCloseModal();
      showToast('Updating case...', 'info');
      createdCaseId = editingCase.id;
      
      try {
        await api.cases.update(editingCase.id, caseData);
        showToast('Case updated successfully', 'success');
      } catch (error) {
        console.error('Error updating case:', error);
        // Rollback optimistic update on error using functional update
        setCases(prevCases => prevCases.map(c => c.id === editingCase.id ? editingCase : c));
        showToast(error.message || 'Error updating case', 'error');
        return;
      }
    } else {
      // Optimistic update: Add case to UI immediately with temporary ID
      const tempId = `temp-${Date.now()}`;
      const newCase = { 
        id: tempId, 
        ...caseData,
        deadline: formData.deadline || '',
        createdAt: { toDate: () => new Date() },
      };
      setCases(prevCases => [...prevCases, newCase]);
      handleCloseModal();
      showToast('Creating case...', 'info');
      
      try {
        const response = await api.cases.create(caseData);
        createdCaseId = response.data?.case?.id || null;
        const createdCase = response.data?.case || { id: createdCaseId || tempId, ...caseData };
        // Replace temporary case with real one using functional update
        setCases(prevCases => prevCases.map(c => c.id === tempId ? createdCase : c));
        showToast('Case created successfully', 'success');
      } catch (error) {
        console.error('Error creating case:', error);
        // Rollback optimistic update on error using functional update
        setCases(prevCases => prevCases.filter(c => c.id !== tempId));
        showToast(error.message || 'Error creating case', 'error');
        return;
      }
    }

    // Create reminder if checkbox is checked and deadline exists
    if (createReminder && formData.deadline && createdCaseId) {
      try {
        const reminderTitleText = reminderTitle.trim() || formData.title;
        const reminderDescText = reminderDescription.trim() || formData.description || '';
        const dueDate = new Date(`${formData.deadline}T${reminderTime}`).toISOString();
        
        const reminderData = {
          title: reminderTitleText,
          date: formData.deadline,
          time: reminderTime,
          priority: formData.priority,
          description: reminderDescText,
          caseId: createdCaseId,
          clientId: selectedClient?.id || null,
          status: 'upcoming',
          dueDate: dueDate,
        };

        await api.reminders.create(reminderData);
        showToast('Case and reminder created successfully', 'success');
      } catch (reminderError) {
        console.error('Error creating reminder:', reminderError);
        showToast('Case saved, but reminder creation failed. You can create it manually.', 'warning');
      }
    }
  };
  
  const handleDeleteClick = (id) => {
    setItemToDelete(id);
    setShowDeleteModal(true);
  };
  
  const handleDeleteConfirm = async () => {
    if (!itemToDelete) return;
    
    // Optimistic update: Remove case from UI immediately using functional update
    let caseToDelete = null;
    setCases(prevCases => {
      caseToDelete = prevCases.find(c => c.id === itemToDelete);
      return prevCases.filter(c => c.id !== itemToDelete);
    });
    
    try {
      await api.cases.delete(itemToDelete);
      showToast('Case deleted successfully', 'success');
      setShowDeleteModal(false);
      setItemToDelete(null);
    } catch (error) {
      console.error('Error deleting case:', error);
      // Rollback optimistic update on error using functional update
      if (caseToDelete) {
        setCases(prevCases => [...prevCases, caseToDelete].sort((a, b) => {
          const aTime = a.createdAt?.toMillis?.() || a.createdAt || 0;
          const bTime = b.createdAt?.toMillis?.() || b.createdAt || 0;
          return bTime - aTime;
        }));
      }
      // Only show error if it's not a "not found" error (case might already be deleted)
      if (!error.message?.includes('not found') && !error.message?.includes('Not Found')) {
        showToast(error.message || 'Error deleting case', 'error');
      } else {
        // Case already deleted, just close modal
        showToast('Case already deleted', 'info');
        setShowDeleteModal(false);
        setItemToDelete(null);
      }
    }
  };
  
  const handleOpenTasksModal = (caseItem) => {
    setSelectedCase(caseItem);
    setIsTasksModalOpen(true);
  };
  
  const handleAddTask = () => {
    if (!newTaskTitle.trim()) return;
    const newTask = { id: Date.now(), title: newTaskTitle, completed: false };
    setCases(prevCases => prevCases.map(c => 
      c.id === selectedCase.id 
        ? { ...c, tasks: [...(c.tasks || []), newTask] }
        : c
    ));
    setSelectedCase({ ...selectedCase, tasks: [...(selectedCase.tasks || []), newTask] });
    setNewTaskTitle('');
    showToast('Task added successfully', 'success');
  };
  
  const handleToggleTask = (taskId) => {
    setCases(prevCases => prevCases.map(c => 
      c.id === selectedCase.id 
        ? { ...c, tasks: c.tasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t) }
        : c
    ));
    setSelectedCase({
      ...selectedCase,
      tasks: selectedCase.tasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t)
    });
  };
  
  const handleDeleteTask = (taskId) => {
    setCases(prevCases => prevCases.map(c => 
      c.id === selectedCase.id 
        ? { ...c, tasks: c.tasks.filter(t => t.id !== taskId) }
        : c
    ));
    setSelectedCase({
      ...selectedCase,
      tasks: selectedCase.tasks.filter(t => t.id !== taskId)
    });
    showToast('Task deleted successfully', 'success');
  };
  
  const getStatusBadge = (status) => {
    const variants = {
      active: 'success',
      pending: 'warning',
      closed: 'default',
    };
    return variants[status] || 'default';
  };
  
  const getPriorityBadge = (priority) => {
    const variants = {
      high: 'error',
      medium: 'warning',
      low: 'default',
    };
    return variants[priority] || 'default';
  };

  // Close export menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showExportMenu && !event.target.closest('.export-menu-container')) {
        setShowExportMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showExportMenu]);
  
  // No loading spinner needed - skeleton handles route-level loading
  
  return (
    <div className="fade-in">
      <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-text-dark mb-1">Cases</h1>
          <p className="text-sm sm:text-base text-gray-600">Manage and track all your legal cases</p>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Export Button */}
          <div className="relative export-menu-container">
            <button
              onClick={() => setShowExportMenu(!showExportMenu)}
              className="flex items-center justify-center gap-1.5 sm:gap-2 px-4 py-2.5 sm:px-4 sm:py-2 min-w-[48px] sm:min-w-auto h-[48px] sm:h-auto border-2 border-primary-end text-primary-end hover:bg-primary-end hover:text-white font-medium rounded-lg transition-all duration-200 focus-ring"
            >
              <Download size={22} className="sm:w-[18px] sm:h-[18px] flex-shrink-0" />
              <span className="hidden sm:inline">Export</span>
            </button>
            {showExportMenu && (
              <div className="absolute left-0 sm:right-0 right-auto sm:left-auto mt-2 w-[calc(100vw-3rem)] sm:w-48 max-w-[280px] sm:max-w-none bg-white rounded-lg shadow-xl border-2 border-gray-200 z-50 py-2">
                <button
                  onClick={() => {
                    try {
                      exportCases(filteredCases, 'csv');
                      showToast('Cases exported to CSV successfully', 'success');
                      setShowExportMenu(false);
                    } catch (error) {
                      showToast(error.message || 'Error exporting cases', 'error');
                    }
                  }}
                  className="w-full px-4 py-3 text-left text-sm sm:text-base text-gray-700 hover:bg-gray-100 active:bg-gray-200 flex items-center gap-3 min-h-[48px]"
                >
                  <FileSpreadsheet size={20} className="flex-shrink-0 text-green-600" />
                  <span className="font-medium">Export as CSV</span>
                </button>
                <button
                  onClick={() => {
                    try {
                      exportCases(filteredCases, 'pdf');
                      showToast('Cases exported to PDF successfully', 'success');
                      setShowExportMenu(false);
                    } catch (error) {
                      showToast(error.message || 'Error exporting cases', 'error');
                    }
                  }}
                  className="w-full px-4 py-3 text-left text-sm sm:text-base text-gray-700 hover:bg-gray-100 active:bg-gray-200 flex items-center gap-3 min-h-[48px]"
                >
                  <FileText size={20} className="flex-shrink-0 text-red-600" />
                  <span className="font-medium">Export as PDF</span>
                </button>
              </div>
            )}
          </div>
          <Button onClick={() => handleOpenModal()} className="flex items-center gap-2 text-sm sm:text-base">
            <Plus size={16} className="sm:w-[18px] sm:h-[18px]" />
            <span className="hidden sm:inline">New Case</span>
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
              placeholder="Search cases by title or client..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus-ring focus:border-primary-end bg-white"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2.5 border border-gray-300 rounded-lg focus-ring focus:border-primary-end bg-white min-w-[180px]"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="pending">Pending</option>
            <option value="closed">Closed</option>
          </select>
        </div>
      </Card>
      
      {/* Cases Table - Desktop */}
      <Card className="overflow-hidden p-0 hidden md:block">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-3 sm:py-4 px-4 sm:px-6 font-semibold text-xs sm:text-sm text-gray-700 uppercase tracking-wider">
                  <button
                    onClick={() => handleSort('title')}
                    className="flex items-center gap-2 hover:text-primary-end transition-colors"
                  >
                    Case Title
                    <ArrowUpDown size={12} className={`sm:w-3.5 sm:h-3.5 ${sortBy === 'title' ? 'text-primary-end' : 'text-gray-400'}`} />
                  </button>
                </th>
                <th className="text-left py-3 sm:py-4 px-4 sm:px-6 font-semibold text-xs sm:text-sm text-gray-700 uppercase tracking-wider">
                  Client
                </th>
                <th className="text-left py-3 sm:py-4 px-4 sm:px-6 font-semibold text-xs sm:text-sm text-gray-700 uppercase tracking-wider">
                  <button
                    onClick={() => handleSort('status')}
                    className="flex items-center gap-2 hover:text-primary-end transition-colors"
                  >
                    Status
                    <ArrowUpDown size={12} className={`sm:w-3.5 sm:h-3.5 ${sortBy === 'status' ? 'text-primary-end' : 'text-gray-400'}`} />
                  </button>
                </th>
                <th className="text-left py-3 sm:py-4 px-4 sm:px-6 font-semibold text-xs sm:text-sm text-gray-700 uppercase tracking-wider">
                  Priority
                </th>
                <th className="text-left py-3 sm:py-4 px-4 sm:px-6 font-semibold text-xs sm:text-sm text-gray-700 uppercase tracking-wider">
                  <button
                    onClick={() => handleSort('deadline')}
                    className="flex items-center gap-2 hover:text-primary-end transition-colors"
                  >
                    Deadline
                    <ArrowUpDown size={12} className={`sm:w-3.5 sm:h-3.5 ${sortBy === 'deadline' ? 'text-primary-end' : 'text-gray-400'}`} />
                  </button>
                </th>
                <th className="text-right py-3 sm:py-4 px-4 sm:px-6 font-semibold text-xs sm:text-sm text-gray-700 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {filteredCases.length > 0 ? (
                filteredCases.map((caseItem, index) => (
                  <motion.tr
                    key={caseItem.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="py-3 sm:py-4 px-4 sm:px-6">
                      <div className="flex items-center gap-2">
                        <Briefcase size={14} className="sm:w-4 sm:h-4 text-gray-400 flex-shrink-0" />
                        <div className="min-w-0">
                          <p className="font-semibold text-sm sm:text-base text-text-dark truncate">{caseItem.title}</p>
                          <p className="text-xs sm:text-sm text-gray-500 mt-0.5 line-clamp-1">{caseItem.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 sm:py-4 px-4 sm:px-6">
                      <span className="text-sm sm:text-base text-text-dark font-medium">{caseItem.clientName}</span>
                    </td>
                    <td className="py-3 sm:py-4 px-4 sm:px-6">
                      <Badge variant={getStatusBadge(caseItem.status)}>
                        {caseItem.status}
                      </Badge>
                    </td>
                    <td className="py-3 sm:py-4 px-4 sm:px-6">
                      <Badge variant={getPriorityBadge(caseItem.priority)}>
                        {caseItem.priority}
                      </Badge>
                    </td>
                    <td className="py-3 sm:py-4 px-4 sm:px-6">
                      <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-700">
                        <Calendar size={12} className="sm:w-3.5 sm:h-3.5 text-gray-400 flex-shrink-0" />
                        <span>{caseItem.deadline ? formatDateString(caseItem.deadline, preferences.dateFormat) : 'N/A'}</span>
                      </div>
                    </td>
                    <td className="py-3 sm:py-4 px-4 sm:px-6">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleOpenModal(caseItem)}
                          className="p-1.5 sm:p-2 rounded-lg hover:bg-primary-end/10 transition-colors group"
                          title="Edit case"
                        >
                          <Edit size={16} className="sm:w-[18px] sm:h-[18px] text-primary-end group-hover:text-primary-start transition-colors" />
                        </button>
                        <button
                          onClick={() => handleDeleteClick(caseItem.id)}
                          className="p-1.5 sm:p-2 rounded-lg hover:bg-status-error/10 transition-colors group"
                          title="Delete case"
                        >
                          <Trash2 size={16} className="sm:w-[18px] sm:h-[18px] text-status-error" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-12 px-6 text-center">
                    <p className="text-sm sm:text-base text-gray-500">No cases found</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Cases Cards - Mobile */}
      <div className="md:hidden space-y-3">
        {filteredCases.length > 0 ? (
          filteredCases.map((caseItem, index) => (
            <motion.div
              key={caseItem.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="p-4">
                <div className="flex items-start gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-primary-start/10 to-primary-end/10 flex-shrink-0">
                    <Briefcase size={20} className="text-primary-end" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-base text-text-dark mb-1 break-words">{caseItem.title}</h3>
                    {caseItem.description && (
                      <p className="text-sm text-gray-600 mb-2 line-clamp-2">{caseItem.description}</p>
                    )}
                  </div>
                </div>
                
                <div className="space-y-2 mb-3">
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="font-medium text-gray-600 w-20">Client:</span>
                    <span className="text-text-dark">{caseItem.clientName}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="font-medium text-gray-600 w-20">Deadline:</span>
                    <div className="flex items-center gap-1.5">
                      <Calendar size={14} className="text-gray-400" />
                      <span>{caseItem.deadline}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 mb-3 pb-3 border-b border-gray-100">
                  <Badge variant={getStatusBadge(caseItem.status)}>
                    {caseItem.status}
                  </Badge>
                  <Badge variant={getPriorityBadge(caseItem.priority)}>
                    {caseItem.priority}
                  </Badge>
                </div>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleOpenModal(caseItem)}
                    className="p-2 rounded-lg hover:bg-primary-end/10 transition-colors"
                    title="Edit case"
                  >
                    <Edit size={18} className="text-primary-end" />
                  </button>
                  <button
                    onClick={() => handleDeleteClick(caseItem.id)}
                    className="p-2 rounded-lg hover:bg-status-error/10 transition-colors"
                    title="Delete case"
                  >
                    <Trash2 size={18} className="text-status-error" />
                  </button>
                </div>
              </Card>
            </motion.div>
          ))
        ) : (
          <Card className="p-8 text-center">
            <p className="text-gray-500">No cases found</p>
          </Card>
        )}
      </div>
      
      {/* Add/Edit Case Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingCase ? 'Edit Case' : 'Create New Case'}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <Input
            label="Case Title"
            type="text"
            name="title"
            placeholder="Enter case title"
            value={formData.title}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.title ? errors.title : ''}
            required
            maxLength={LIMITS.TITLE.max}
          />
          <Select
            label="Client Name"
            name="clientName"
            value={formData.clientName}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.clientName ? errors.clientName : ''}
            required
          >
            <option value="">Select a client</option>
            {clients.length === 0 ? (
              <option value="" disabled>No clients available. Please add a client first.</option>
            ) : (
              clients.map(client => (
                <option key={client.id} value={client.fullName}>
                  {client.fullName}
                </option>
              ))
            )}
          </Select>
          {editingCase && editingCase.clientName && !clients.find(c => c.fullName === editingCase.clientName) && (
            <p className="text-xs text-amber-600 mt-1">
              ⚠️ Note: The selected client "{editingCase.clientName}" may have been deleted.
            </p>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label="Status"
              name="status"
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            >
              <option value="pending">Pending</option>
              <option value="active">Active</option>
              <option value="closed">Closed</option>
            </Select>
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
          </div>
          <Input
            label="Deadline"
            type="date"
            name="deadline"
            value={formData.deadline}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.deadline ? errors.deadline : ''}
            required
          />
          
          {/* Create Reminder Checkbox */}
          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={createReminder}
                onChange={(e) => {
                  setCreateReminder(e.target.checked);
                  if (!e.target.checked) {
                    setReminderTitle('');
                    setReminderDescription('');
                    setReminderErrors({});
                  }
                }}
                disabled={!formData.deadline}
                className="w-5 h-5 rounded border-2 border-gray-300 text-primary-end focus:ring-2 focus:ring-primary-end focus:ring-offset-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              />
              <span className={`text-sm font-medium ${!formData.deadline ? 'text-gray-400' : 'text-text-dark group-hover:text-primary-end transition-colors'}`}>
                Create reminder for this case
              </span>
            </label>
            {!formData.deadline && (
              <p className="text-xs text-gray-500 ml-8">Please set a deadline first to create a reminder</p>
            )}
            {createReminder && formData.deadline && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="ml-8 space-y-4 pt-2 border-t border-gray-200"
              >
                <p className="text-xs text-gray-600">A reminder will be created for the case deadline</p>

                  <Input
                    label="Reminder Time"
                    type="time"
                    value={reminderTime}
                    onChange={(e) => {
                      setReminderTime(e.target.value);
                      if (reminderErrors.time) {
                        const error = validateTime(e.target.value, 'Reminder time');
                        setReminderErrors({ ...reminderErrors, time: error });
                      }
                    }}
                    onBlur={(e) => {
                      const error = validateTime(e.target.value, 'Reminder time');
                      setReminderErrors({ ...reminderErrors, time: error });
                    }}
                    error={reminderErrors.time || ''}
                    required
                  />
                
                <Input
                  label="Reminder Title (Optional)"
                  type="text"
                  placeholder="Auto-filled from case title"
                  value={reminderTitle}
                  onChange={(e) => {
                    setReminderTitle(e.target.value);
                    if (reminderErrors.title) {
                      if (e.target.value && e.target.value.length > LIMITS.TITLE.max) {
                        setReminderErrors({ ...reminderErrors, title: `Reminder title must be no more than ${LIMITS.TITLE.max} characters` });
                      } else {
                        setReminderErrors({ ...reminderErrors, title: '' });
                      }
                    }
                  }}
                  onBlur={(e) => {
                    if (e.target.value && e.target.value.length > LIMITS.TITLE.max) {
                      setReminderErrors({ ...reminderErrors, title: `Reminder title must be no more than ${LIMITS.TITLE.max} characters` });
                    } else {
                      setReminderErrors({ ...reminderErrors, title: '' });
                    }
                  }}
                  error={reminderErrors.title || ''}
                  maxLength={LIMITS.TITLE.max}
                />
                
                <Textarea
                  label="Reminder Description (Optional)"
                  rows={3}
                  placeholder="Auto-filled from case description"
                  value={reminderDescription}
                  onChange={(e) => {
                    setReminderDescription(e.target.value);
                    if (reminderErrors.description) {
                      if (e.target.value && e.target.value.length > LIMITS.DESCRIPTION.max) {
                        setReminderErrors({ ...reminderErrors, description: `Reminder description must be no more than ${LIMITS.DESCRIPTION.max} characters` });
                      } else {
                        setReminderErrors({ ...reminderErrors, description: '' });
                      }
                    }
                  }}
                  onBlur={(e) => {
                    if (e.target.value && e.target.value.length > LIMITS.DESCRIPTION.max) {
                      setReminderErrors({ ...reminderErrors, description: `Reminder description must be no more than ${LIMITS.DESCRIPTION.max} characters` });
                    } else {
                      setReminderErrors({ ...reminderErrors, description: '' });
                    }
                  }}
                  error={reminderErrors.description || ''}
                  maxLength={LIMITS.DESCRIPTION.max}
                />
              </motion.div>
            )}
          </div>
          
          <Textarea
            label="Description"
            name="description"
            rows={4}
            placeholder="Enter case description"
            value={formData.description}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.description ? errors.description : ''}
            maxLength={LIMITS.DESCRIPTION.max}
          />
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button type="submit" className="flex-1">Save Case</Button>
            <Button type="button" variant="outline" onClick={handleCloseModal} className="flex-1">
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
      
      {/* Tasks Modal */}
      <Modal
        isOpen={isTasksModalOpen}
        onClose={() => {
          setIsTasksModalOpen(false);
          setSelectedCase(null);
          setNewTaskTitle('');
        }}
        title={`Tasks - ${selectedCase?.title}`}
        size="md"
      >
        <div className="space-y-4">
          {/* Add Task */}
          <div className="flex gap-2">
            <Input
              placeholder="Enter task title..."
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddTask()}
              className="flex-1"
            />
            <Button onClick={handleAddTask} className="flex items-center gap-2">
              <Plus size={18} />
              <span className="hidden sm:inline">Add</span>
            </Button>
          </div>
          
          {/* Tasks List */}
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {selectedCase?.tasks && selectedCase.tasks.length > 0 ? (
              selectedCase.tasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                >
                  <button
                    onClick={() => handleToggleTask(task.id)}
                    className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                      task.completed
                        ? 'bg-status-success border-status-success text-white'
                        : 'border-gray-300 hover:border-primary-end'
                    }`}
                  >
                    {task.completed && <CheckSquare size={14} />}
                  </button>
                  <span className={`flex-1 text-sm ${task.completed ? 'line-through text-gray-500' : 'text-text-dark'}`}>
                    {task.title}
                  </span>
                  <button
                    onClick={() => handleDeleteTask(task.id)}
                    className="p-1 rounded hover:bg-red-50 transition-colors"
                  >
                    <X size={16} className="text-status-error" />
                  </button>
                </div>
              ))
            ) : (
              <p className="text-center text-gray-500 py-8 text-sm">No tasks yet. Add a task to get started.</p>
            )}
          </div>
        </div>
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
              <h3 className="text-lg font-semibold text-text-dark mb-2">Are you sure you want to delete this case?</h3>
              <p className="text-sm text-gray-600">
                This action cannot be undone. All associated tasks and data will be permanently deleted.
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
    </div>
  );
}
