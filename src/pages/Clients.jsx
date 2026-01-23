import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { collection, onSnapshot } from 'firebase/firestore';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Badge from '../components/ui/Badge';
import { useToast } from '../components/ui/Toast';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase';
import { Plus, Search, Edit, Trash2, Mail, Phone, ArrowUpDown, AlertTriangle, Download, FileText, FileSpreadsheet } from 'lucide-react';
import { validateEmail, validateLength, validatePhone, LIMITS } from '../utils/validation';
import api from '../utils/api';
import { exportClients } from '../utils/export';

export default function Clients() {
  const { showToast } = useToast();
  const { user } = useAuth();
  const [clients, setClients] = useState([]);
  const [cases, setCases] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingClient, setEditingClient] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [formData, setFormData] = useState({ fullName: '', email: '', phone: '', status: 'active' });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [showExportMenu, setShowExportMenu] = useState(false);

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
  
  // Fetch clients and cases from Firestore subcollections (Hybrid Model - Read from Firestore, Write via API)
  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    const clientsRef = collection(db, 'users', user.uid, 'clients');
    const unsubscribeClients = onSnapshot(clientsRef, (snapshot) => {
      const clientsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setClients(clientsData);
    }, (error) => {
      console.error('Error fetching clients:', error);
      showToast('Error loading clients', 'error');
      setLoading(false);
    });

    // Fetch cases to calculate case count for each client
    const casesRef = collection(db, 'users', user.uid, 'cases');
    const unsubscribeCases = onSnapshot(casesRef, (snapshot) => {
      const casesData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setCases(casesData);
      setLoading(false);
    }, (error) => {
      console.error('Error fetching cases:', error);
      setLoading(false);
    });

    return () => {
      unsubscribeClients();
      unsubscribeCases();
    };
  }, [user, showToast]);
  
  // Calculate case count for each client (use clientId for accurate matching) - memoized
  const clientsWithCaseCount = useMemo(() => {
    return clients.map(client => {
      const caseCount = cases.filter(caseItem => 
        caseItem.clientId === client.id || caseItem.clientName === client.fullName
      ).length;
      return {
        ...client,
        caseCount
      };
    });
  }, [clients, cases]);

  // Filtered and sorted clients - memoized
  const filteredClients = useMemo(() => {
    return clientsWithCaseCount
      .filter(client => 
        (client.fullName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (client.email || '').toLowerCase().includes(searchTerm.toLowerCase())
      )
      .sort((a, b) => {
        let comparison = 0;
        if (sortBy === 'name') {
          comparison = (a.fullName || '').localeCompare(b.fullName || '');
        } else if (sortBy === 'cases') {
          comparison = (b.caseCount || 0) - (a.caseCount || 0);
        } else if (sortBy === 'status') {
          comparison = a.status.localeCompare(b.status);
        }
        return sortOrder === 'asc' ? comparison : -comparison;
      });
  }, [clientsWithCaseCount, searchTerm, sortBy, sortOrder]);
  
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
      case 'fullName':
        error = validateLength(value, LIMITS.NAME.min, LIMITS.NAME.max, 'Full name');
        break;
      case 'email':
        error = validateEmail(value);
        if (!error && value.length > LIMITS.EMAIL.max) {
          error = `Email must be no more than ${LIMITS.EMAIL.max} characters`;
        }
        break;
      case 'phone':
        error = validatePhone(value);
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
    if (name === 'fullName' && value.length > LIMITS.NAME.max) {
      newValue = value.slice(0, LIMITS.NAME.max);
    } else if (name === 'email' && value.length > LIMITS.EMAIL.max) {
      newValue = value.slice(0, LIMITS.EMAIL.max);
    } else if (name === 'phone' && value.length > LIMITS.PHONE.max) {
      newValue = value.slice(0, LIMITS.PHONE.max);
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
    newErrors.fullName = validateLength(formData.fullName, LIMITS.NAME.min, LIMITS.NAME.max, 'Full name');
    newErrors.email = validateEmail(formData.email);
    if (!newErrors.email && formData.email.length > LIMITS.EMAIL.max) {
      newErrors.email = `Email must be no more than ${LIMITS.EMAIL.max} characters`;
    }
    newErrors.phone = validatePhone(formData.phone);
    
    setErrors(newErrors);
    setTouched({ fullName: true, email: true, phone: true });
    
    return !Object.values(newErrors).some(error => error);
  };
  
  const handleOpenModal = (client = null) => {
    if (client) {
      setEditingClient(client);
      setFormData({
        fullName: client.fullName || '',
        email: client.email || '',
        phone: client.phone || '',
        status: client.status || 'active'
      });
    } else {
      setEditingClient(null);
      setFormData({ fullName: '', email: '', phone: '', status: 'active' });
    }
    setErrors({});
    setTouched({});
    setIsModalOpen(true);
  };
  
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingClient(null);
    setFormData({ fullName: '', email: '', phone: '', status: 'active' });
    setErrors({});
    setTouched({});
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      showToast('Please fix the errors in the form', 'error');
      return;
    }
    
    const clientData = {
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      status: formData.status,
    };

    if (editingClient) {
      // Optimistic update: Update client in UI immediately
      const updatedClient = { ...editingClient, ...clientData };
      setClients(prevClients => prevClients.map(c => c.id === editingClient.id ? updatedClient : c));
      handleCloseModal();
      showToast('Updating client...', 'info');
      
      try {
        await api.clients.update(editingClient.id, clientData);
        showToast('Client updated successfully', 'success');
      } catch (error) {
        console.error('Error updating client:', error);
        // Rollback optimistic update on error using functional update
        setClients(prevClients => prevClients.map(c => c.id === editingClient.id ? editingClient : c));
        showToast(error.message || 'Error updating client', 'error');
      }
    } else {
      // Optimistic update: Add client to UI immediately with temporary ID
      const tempId = `temp-${Date.now()}`;
      const newClient = { id: tempId, ...clientData, caseCount: 0 };
      setClients(prevClients => [...prevClients, newClient]);
      handleCloseModal();
      showToast('Adding client...', 'info');
      
      try {
        const response = await api.clients.create(clientData);
        const createdClient = response.data?.client || { id: response.data?.id || tempId, ...clientData, caseCount: 0 };
        // Replace temporary client with real one using functional update
        setClients(prevClients => prevClients.map(c => c.id === tempId ? createdClient : c));
        showToast('Client added successfully', 'success');
      } catch (error) {
        console.error('Error creating client:', error);
        // Rollback optimistic update on error using functional update
        setClients(prevClients => prevClients.filter(c => c.id !== tempId));
        showToast(error.message || 'Error adding client', 'error');
      }
    }
  };
  
  const handleDeleteClick = (id) => {
    setItemToDelete(id);
    setShowDeleteModal(true);
  };
  
  const handleDeleteConfirm = async () => {
    if (!itemToDelete) return;
    
    // Optimistic update: Remove client from UI immediately using functional update
    let clientToDelete = null;
    setClients(prevClients => {
      clientToDelete = prevClients.find(c => c.id === itemToDelete);
      return prevClients.filter(c => c.id !== itemToDelete);
    });
    
    try {
      // Delete client via backend API
      await api.clients.delete(itemToDelete);
      showToast('Client deleted successfully', 'success');
      setShowDeleteModal(false);
      setItemToDelete(null);
    } catch (error) {
      console.error('Error deleting client:', error);
      // Rollback optimistic update on error using functional update
      if (clientToDelete) {
        setClients(prevClients => [...prevClients, clientToDelete].sort((a, b) => {
          const aName = (a.fullName || '').toLowerCase();
          const bName = (b.fullName || '').toLowerCase();
          return aName.localeCompare(bName);
        }));
      }
      // Only show error if it's not a "not found" error (client might already be deleted)
      if (!error.message?.includes('not found') && !error.message?.includes('Not Found')) {
        showToast(error.message || 'Error deleting client', 'error');
      } else {
        // Client already deleted, just close modal
        showToast('Client already deleted', 'info');
        setShowDeleteModal(false);
        setItemToDelete(null);
      }
    }
  };
  
  if (loading) {
    return (
      <div className="max-w-7xl mx-auto flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-end"></div>
          <p className="mt-2 text-sm text-gray-600">Loading clients...</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-text-dark mb-1">Clients</h1>
          <p className="text-sm sm:text-base text-gray-600">Manage your client database and relationships</p>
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
                      exportClients(filteredClients, 'csv');
                      showToast('Clients exported to CSV successfully', 'success');
                      setShowExportMenu(false);
                    } catch (error) {
                      showToast(error.message || 'Error exporting clients', 'error');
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
                      exportClients(filteredClients, 'pdf');
                      showToast('Clients exported to PDF successfully', 'success');
                      setShowExportMenu(false);
                    } catch (error) {
                      showToast(error.message || 'Error exporting clients', 'error');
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
            <span className="hidden sm:inline">Add Client</span>
            <span className="sm:hidden">Add</span>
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
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus-ring focus:border-primary-end bg-white"
            />
          </div>
          <select
            value={sortBy}
            onChange={(e) => handleSort(e.target.value)}
            className="px-4 py-2.5 border border-gray-300 rounded-lg focus-ring focus:border-primary-end bg-white min-w-[180px]"
          >
            <option value="name">Sort by Name</option>
            <option value="cases">Sort by Cases</option>
            <option value="status">Sort by Status</option>
          </select>
        </div>
      </Card>
      
      {/* Clients Table - Desktop */}
      <Card className="overflow-hidden p-0 hidden md:block">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-3 sm:py-4 px-4 sm:px-6 font-semibold text-xs sm:text-sm text-gray-700 uppercase tracking-wider">
                  <button
                    onClick={() => handleSort('name')}
                    className="flex items-center gap-2 hover:text-primary-end transition-colors"
                  >
                    Name
                    <ArrowUpDown size={12} className={`sm:w-3.5 sm:h-3.5 ${sortBy === 'name' ? 'text-primary-end' : 'text-gray-400'}`} />
                  </button>
                </th>
                <th className="text-left py-3 sm:py-4 px-4 sm:px-6 font-semibold text-xs sm:text-sm text-gray-700 uppercase tracking-wider">
                  Contact Information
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
                  <button
                    onClick={() => handleSort('cases')}
                    className="flex items-center gap-2 hover:text-primary-end transition-colors"
                  >
                    Cases
                    <ArrowUpDown size={12} className={`sm:w-3.5 sm:h-3.5 ${sortBy === 'cases' ? 'text-primary-end' : 'text-gray-400'}`} />
                  </button>
                </th>
                <th className="text-right py-3 sm:py-4 px-4 sm:px-6 font-semibold text-xs sm:text-sm text-gray-700 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {filteredClients.length > 0 ? (
                filteredClients.map((client, index) => (
                  <motion.tr
                    key={client.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="py-3 sm:py-4 px-4 sm:px-6">
                      <p className="font-semibold text-sm sm:text-base text-text-dark">{client.fullName}</p>
                    </td>
                    <td className="py-3 sm:py-4 px-4 sm:px-6">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-700">
                          <Mail size={12} className="sm:w-3.5 sm:h-3.5 text-gray-400" />
                          <span className="truncate">{client.email}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-700">
                          <Phone size={12} className="sm:w-3.5 sm:h-3.5 text-gray-400" />
                          <span>{client.phone}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 sm:py-4 px-4 sm:px-6">
                      <Badge variant={client.status === 'active' ? 'success' : 'default'}>
                        {client.status}
                      </Badge>
                    </td>
                    <td className="py-3 sm:py-4 px-4 sm:px-6">
                      <span className="text-sm sm:text-base text-text-dark font-semibold">{client.caseCount || 0}</span>
                      <span className="text-gray-500 text-xs sm:text-sm ml-1">cases</span>
                    </td>
                    <td className="py-3 sm:py-4 px-4 sm:px-6">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleOpenModal(client)}
                          className="p-1.5 sm:p-2 rounded-lg hover:bg-primary-end/10 transition-colors group"
                          title="Edit client"
                        >
                          <Edit size={16} className="sm:w-[18px] sm:h-[18px] text-primary-end group-hover:text-primary-start transition-colors" />
                        </button>
                        <button
                          onClick={() => handleDeleteClick(client.id)}
                          className="p-1.5 sm:p-2 rounded-lg hover:bg-status-error/10 transition-colors group"
                          title="Delete client"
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
                    <p className="text-sm sm:text-base text-gray-500">No clients found</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Clients Cards - Mobile */}
      <div className="md:hidden space-y-3">
        {filteredClients.length > 0 ? (
          filteredClients.map((client, index) => (
            <motion.div
              key={client.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-base text-text-dark mb-2 truncate">{client.fullName}</h3>
                    <div className="space-y-1.5 mb-3">
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <Mail size={14} className="text-gray-400 flex-shrink-0" />
                        <span className="truncate">{client.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <Phone size={14} className="text-gray-400 flex-shrink-0" />
                        <span>{client.phone}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div className="flex items-center gap-3">
                    <Badge variant={client.status === 'active' ? 'success' : 'default'}>
                      {client.status}
                    </Badge>
                    <span className="text-sm text-gray-600">
                      <span className="font-semibold text-text-dark">{client.caseCount || 0}</span> cases
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleOpenModal(client)}
                      className="p-2 rounded-lg hover:bg-primary-end/10 transition-colors"
                      title="Edit client"
                    >
                      <Edit size={18} className="text-primary-end" />
                    </button>
                    <button
                      onClick={() => handleDeleteClick(client.id)}
                      className="p-2 rounded-lg hover:bg-status-error/10 transition-colors"
                      title="Delete client"
                    >
                      <Trash2 size={18} className="text-status-error" />
                    </button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))
        ) : (
          <Card className="p-8 text-center">
            <p className="text-gray-500">No clients found</p>
          </Card>
        )}
      </div>
      
      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingClient ? 'Edit Client' : 'Add New Client'}
        size="md"
      >
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <Input
            label="Full Name"
            type="text"
            name="fullName"
            placeholder="Enter client's full name"
            value={formData.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.fullName ? errors.fullName : ''}
            required
            maxLength={LIMITS.NAME.max}
          />
          <Input
            label="Email Address"
            type="email"
            name="email"
            placeholder="client@example.com"
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.email ? errors.email : ''}
            required
            maxLength={LIMITS.EMAIL.max}
          />
          <Input
            label="Phone Number"
            type="tel"
            name="phone"
            placeholder="+1 234-567-8900"
            value={formData.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.phone ? errors.phone : ''}
            required
            maxLength={LIMITS.PHONE.max}
          />
          <Select
            label="Status"
            name="status"
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </Select>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button type="submit" className="flex-1">Save Client</Button>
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
              <h3 className="text-lg font-semibold text-text-dark mb-2">Are you sure you want to delete this client?</h3>
              <p className="text-sm text-gray-600">
                This action cannot be undone. The client will be permanently deleted. Associated cases will remain but the client reference will be removed.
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
