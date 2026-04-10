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
import { formatDate } from '../utils/dateFormat';
import { Plus, Search, Upload, FileText, Download, Trash2, File, Edit, AlertTriangle } from 'lucide-react';
import { validateLength, LIMITS } from '../utils/validation';
import api from '../utils/api';

export default function Documents() {
  const { showToast } = useToast();
  const { user, preferences } = useAuth();
  const [documents, setDocuments] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [formData, setFormData] = useState({ name: '', type: 'case', description: '', content: '' });
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [editingTemplate, setEditingTemplate] = useState(null);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [itemToDelete, setItemToDelete] = useState({ id: null, type: null });
  
  // Fetch documents and templates from Firestore (Hybrid Model - Read from Firestore, Write via API)
  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    // Fetch documents
    const documentsRef = collection(db, 'users', user.uid, 'documents');
    const unsubscribeDocs = onSnapshot(documentsRef, (snapshot) => {
      try {
        const docsData = snapshot.docs.map(doc => {
          try {
            const data = doc.data();
            return {
              id: doc.id,
              ...data,
              // Preserve original type ('case', 'client', 'general') and add UI type
              documentType: data.type || 'general', // Original type from backend
              type: 'document' // UI type to distinguish from templates
            };
          } catch (err) {
            console.error('Error mapping document:', err);
            return null;
          }
        }).filter(Boolean);
        
        // Sort by createdAt in memory if available - with safe handling
        const sortedDocs = docsData.sort((a, b) => {
          try {
            let aTime = 0;
            let bTime = 0;
            
            if (a.createdAt) {
              if (typeof a.createdAt.toMillis === 'function') {
                aTime = a.createdAt.toMillis();
              } else if (typeof a.createdAt === 'number') {
                aTime = a.createdAt;
              } else if (a.createdAt.seconds) {
                aTime = a.createdAt.seconds * 1000;
              }
            }
            
            if (b.createdAt) {
              if (typeof b.createdAt.toMillis === 'function') {
                bTime = b.createdAt.toMillis();
              } else if (typeof b.createdAt === 'number') {
                bTime = b.createdAt;
              } else if (b.createdAt.seconds) {
                bTime = b.createdAt.seconds * 1000;
              }
            }
            
            return bTime - aTime;
          } catch (err) {
            console.error('Error sorting documents:', err);
            return 0;
          }
        });
        
        setDocuments(sortedDocs);
        setLoading(false);
      } catch (error) {
        console.error('Error processing documents:', error);
        setDocuments([]);
        setLoading(false);
      }
    }, (error) => {
      console.error('Error fetching documents:', error);
      showToast('Error loading documents', 'error');
      setDocuments([]);
      setLoading(false);
    });

    // Fetch templates
    const templatesRef = collection(db, 'users', user.uid, 'templates');
    const unsubscribeTemplates = onSnapshot(templatesRef, (snapshot) => {
      try {
        const templatesData = snapshot.docs.map(doc => {
          try {
            return {
              id: doc.id,
              ...doc.data(),
              type: 'template'
            };
          } catch (err) {
            console.error('Error mapping template:', err);
            return null;
          }
        }).filter(Boolean);
        
        // Sort by createdAt in memory if available - with safe handling
        const sortedTemplates = templatesData.sort((a, b) => {
          try {
            let aTime = 0;
            let bTime = 0;
            
            if (a.createdAt) {
              if (typeof a.createdAt.toMillis === 'function') {
                aTime = a.createdAt.toMillis();
              } else if (typeof a.createdAt === 'number') {
                aTime = a.createdAt;
              } else if (a.createdAt.seconds) {
                aTime = a.createdAt.seconds * 1000;
              }
            }
            
            if (b.createdAt) {
              if (typeof b.createdAt.toMillis === 'function') {
                bTime = b.createdAt.toMillis();
              } else if (typeof b.createdAt === 'number') {
                bTime = b.createdAt;
              } else if (b.createdAt.seconds) {
                bTime = b.createdAt.seconds * 1000;
              }
            }
            
            return bTime - aTime;
          } catch (err) {
            console.error('Error sorting templates:', err);
            return 0;
          }
        });
        
        setTemplates(sortedTemplates);
      } catch (error) {
        console.error('Error processing templates:', error);
        setTemplates([]);
      }
    }, (error) => {
      console.error('Error fetching templates:', error);
      setTemplates([]);
    });

    return () => {
      unsubscribeDocs();
      unsubscribeTemplates();
    };
  }, [user, showToast]);

  // Combine documents and templates for display - with safe handling
  const allItems = useMemo(() => {
    try {
      return [...(documents || []), ...(templates || [])];
    } catch (error) {
      console.error('Error combining items:', error);
      return [];
    }
  }, [documents, templates]);
  
  const filteredDocuments = useMemo(() => {
    try {
      return allItems.filter(doc => {
        if (!doc || !doc.name) return false;
        try {
          const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase());
          let matchesType = true;
          if (typeFilter === 'all') {
            matchesType = true; // Show all
          } else if (typeFilter === 'document') {
            // Show all documents (case, client, general types, but not templates)
            // Documents have type 'document' (UI type) and documentType 'case', 'client', or 'general'
            matchesType = doc.type === 'document';
          } else if (typeFilter === 'template') {
            matchesType = doc.type === 'template'; // Show only templates
          }
          return matchesSearch && matchesType;
        } catch (error) {
          console.error('Error filtering document:', error);
          return false;
        }
      });
    } catch (error) {
      console.error('Error filtering documents:', error);
      return [];
    }
  }, [allItems, searchTerm, typeFilter]);
  
  const filteredTemplates = useMemo(() => {
    try {
      return allItems.filter(doc => {
        if (!doc || !doc.name) return false;
        try {
          const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase());
          return matchesSearch && doc.type === 'template';
        } catch (error) {
          console.error('Error filtering template:', error);
          return false;
        }
      });
    } catch (error) {
      console.error('Error filtering templates:', error);
      return [];
    }
  }, [allItems, searchTerm]);
  
  const validateField = (name, value, isTemplate = false) => {
    let error = '';
    switch (name) {
      case 'name':
        if (isTemplate) {
          error = validateLength(value || '', LIMITS.TITLE.min, LIMITS.TITLE.max, 'Template name');
        } else {
          if (value && value.length > LIMITS.TITLE.max) {
            error = `Document name must be no more than ${LIMITS.TITLE.max} characters`;
          }
        }
        break;
      case 'description':
        if (value && value.length > LIMITS.DESCRIPTION.max) {
          error = `Description must be no more than ${LIMITS.DESCRIPTION.max} characters`;
        }
        break;
      case 'content':
        if (value && value.length > LIMITS.NOTES.max) {
          error = `Template content must be no more than ${LIMITS.NOTES.max} characters`;
        }
        break;
      default:
        break;
    }
    return error;
  };
  
  const handleBlur = (e, isTemplate = false) => {
    const { name, value } = e.target;
    setTouched({ ...touched, [name]: true });
    const error = validateField(name, value, isTemplate);
    setErrors({ ...errors, [name]: error });
  };
  
  const handleChange = (e, isTemplate = false) => {
    const { name, value } = e.target;
    
    // Apply character limits
    let newValue = value;
    if (name === 'name' && value && value.length > LIMITS.TITLE.max) {
      newValue = value.slice(0, LIMITS.TITLE.max);
    } else if (name === 'description' && value && value.length > LIMITS.DESCRIPTION.max) {
      newValue = value.slice(0, LIMITS.DESCRIPTION.max);
    } else if (name === 'content' && value && value.length > LIMITS.NOTES.max) {
      newValue = value.slice(0, LIMITS.NOTES.max);
    }
    
    setFormData({ ...formData, [name]: newValue });
    
    // Clear error when user starts typing
    if (errors[name] && touched[name]) {
      const error = validateField(name, newValue, isTemplate);
      setErrors({ ...errors, [name]: error });
    }
  };
  
  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowedTypes.includes(file.type)) {
      showToast('Invalid file type. Please upload PDF, DOC, or DOCX files only.', 'error');
      return;
    }

    // Validate file size (10MB max)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      showToast('File size exceeds 10MB limit. Please choose a smaller file.', 'error');
      return;
    }

    setSelectedFile(file);
    
    // Auto-fill document name if empty
    if (!formData.name || formData.name.trim() === '') {
      const fileNameWithoutExt = file.name.replace(/\.[^/.]+$/, '');
      setFormData(prev => ({ ...prev, name: fileNameWithoutExt }));
    }
  };

  const validateUploadForm = () => {
    const newErrors = {};
    if (!formData.name || formData.name.trim() === '') {
      newErrors.name = 'Document name is required';
    } else if (formData.name && formData.name.length > LIMITS.TITLE.max) {
      newErrors.name = `Document name must be no more than ${LIMITS.TITLE.max} characters`;
    }
    if (!selectedFile) {
      newErrors.file = 'Please select a file to upload';
    }
    if (formData.description && formData.description.length > LIMITS.DESCRIPTION.max) {
      newErrors.description = `Description must be no more than ${LIMITS.DESCRIPTION.max} characters`;
    }
    
    setErrors(newErrors);
    setTouched({ name: true, description: true, file: true });
    
    return !Object.values(newErrors).some(error => error);
  };
  
  const validateTemplateForm = () => {
    const newErrors = {};
    newErrors.name = validateLength(formData.name || '', LIMITS.TITLE.min, LIMITS.TITLE.max, 'Template name');
    if (formData.description && formData.description.length > LIMITS.DESCRIPTION.max) {
      newErrors.description = `Description must be no more than ${LIMITS.DESCRIPTION.max} characters`;
    }
    if (formData.content && formData.content.length > LIMITS.NOTES.max) {
      newErrors.content = `Template content must be no more than ${LIMITS.NOTES.max} characters`;
    }
    
    setErrors(newErrors);
    setTouched({ name: true, description: true, content: true });
    
    return !Object.values(newErrors).some(error => error);
  };
  
  const handleUpload = async (e) => {
    e.preventDefault();
    
    if (!validateUploadForm()) {
      showToast('Please fix the errors in the form', 'error');
      return;
    }
    
    if (!user) {
      showToast('User not authenticated', 'error');
      return;
    }

    if (!selectedFile) {
      showToast('Please select a file to upload', 'error');
      return;
    }
    
    setUploading(true);
    setUploadProgress(0);
    
    const documentName = (formData.name || '').trim();
    const documentPayload = {
      name: documentName,
      type: formData.type || 'case',
    };
    
    // Only add description if it's not empty
    if (formData.description && formData.description.trim()) {
      documentPayload.description = formData.description.trim();
    }
    
    // Optimistic update: Add document to UI immediately with temporary ID
    const tempId = `temp-${Date.now()}`;
    const newDocument = {
      id: tempId,
      ...documentPayload,
      type: 'document',
      documentType: documentPayload.type,
      status: 'uploading',
      createdAt: { toDate: () => new Date() },
    };
    setDocuments(prevDocuments => [...prevDocuments, newDocument]);
    setIsUploadModalOpen(false);
    showToast('Uploading document...', 'info');
    
    try {
      // Step 1: Create document entry in Firestore first
      setUploadProgress(20);
      const documentResponse = await api.documents.create(documentPayload);
      const documentId = documentResponse.data?.document?.id;

      // Step 2: Upload file to Cloudinary (includes metadata save)
      setUploadProgress(50);
      const uploadResponse = await api.uploads.uploadFile(selectedFile, documentId);

      if (!uploadResponse.success) {
        throw new Error(uploadResponse.message || 'Failed to upload file');
      }

      setUploadProgress(100);
      
      // Replace temporary document with real one from Firestore (will be updated by onSnapshot)
      // Just remove temp document, real one will come from Firestore using functional update
      setDocuments(prevDocuments => prevDocuments.filter(d => d.id !== tempId));
      
      // Reset form
      setFormData({ name: '', type: 'case', description: '', content: '' });
      setSelectedFile(null);
      setErrors({});
      setTouched({});
      setUploadProgress(0);
      
      showToast('Document uploaded successfully', 'success');
    } catch (error) {
      console.error('Error uploading document:', error);
      // Rollback optimistic update on error using functional update
      setDocuments(prevDocuments => prevDocuments.filter(d => d.id !== tempId));
      const errorMessage = error.message || 'Error uploading document. Please try again.';
      showToast(errorMessage, 'error');
      setUploadProgress(0);
      // Reopen modal on error so user can retry
      setIsUploadModalOpen(true);
    } finally {
      setUploading(false);
    }
  };
  
  const handleOpenTemplateEditor = (template = null) => {
    if (template) {
      setEditingTemplate(template);
      setFormData({ name: template.name, type: 'template', description: template.description || '', content: template.content || '' });
    } else {
      setEditingTemplate(null);
      setFormData({ name: '', type: 'case', description: '', content: '' });
    }
    setErrors({});
    setTouched({});
    setIsTemplateModalOpen(true);
  };
  
  const handleCreateTemplate = async (e) => {
    e.preventDefault();
    
    if (!validateTemplateForm()) {
      showToast('Please fix the errors in the form', 'error');
      return;
    }
    
    const templateData = {
      name: formData.name,
      description: formData.description || '',
      content: formData.content || '',
    };

    if (editingTemplate) {
      // Optimistic update: Update template in UI immediately using functional update
      const updatedTemplate = { ...editingTemplate, ...templateData };
      setTemplates(prevTemplates => prevTemplates.map(t => t.id === editingTemplate.id ? updatedTemplate : t));
      setIsTemplateModalOpen(false);
      setFormData({ name: '', type: 'case', description: '', content: '' });
      setEditingTemplate(null);
      setErrors({});
      setTouched({});
      showToast('Updating template...', 'info');
      
      try {
        await api.templates.update(editingTemplate.id, templateData);
        showToast('Template updated successfully', 'success');
      } catch (error) {
        console.error('Error updating template:', error);
        // Rollback optimistic update on error using functional update
        setTemplates(prevTemplates => prevTemplates.map(t => t.id === editingTemplate.id ? editingTemplate : t));
        showToast(error.message || 'Error updating template', 'error');
      }
    } else {
      // Optimistic update: Add template to UI immediately with temporary ID
      const tempId = `temp-${Date.now()}`;
      const newTemplate = { 
        id: tempId, 
        ...templateData,
        type: 'template',
        createdAt: { toDate: () => new Date() },
      };
      setTemplates(prevTemplates => [...prevTemplates, newTemplate].sort((a, b) => {
        try {
          let aTime = 0;
          let bTime = 0;
          if (a.createdAt) {
            if (typeof a.createdAt.toMillis === 'function') {
              aTime = a.createdAt.toMillis();
            } else if (typeof a.createdAt === 'number') {
              aTime = a.createdAt;
            } else if (a.createdAt.seconds) {
              aTime = a.createdAt.seconds * 1000;
            }
          }
          if (b.createdAt) {
            if (typeof b.createdAt.toMillis === 'function') {
              bTime = b.createdAt.toMillis();
            } else if (typeof b.createdAt === 'number') {
              bTime = b.createdAt;
            } else if (b.createdAt.seconds) {
              bTime = b.createdAt.seconds * 1000;
            }
          }
          return bTime - aTime;
        } catch (err) {
          return 0;
        }
      }));
      setIsTemplateModalOpen(false);
      setFormData({ name: '', type: 'case', description: '', content: '' });
      setEditingTemplate(null);
      setErrors({});
      setTouched({});
      showToast('Creating template...', 'info');
      
      try {
        const response = await api.templates.create(templateData);
        const createdTemplate = response.data?.template || { 
          id: response.data?.id || tempId, 
          ...templateData,
          type: 'template',
        };
        // Replace temporary template with real one using functional update
        setTemplates(prevTemplates => prevTemplates.map(t => t.id === tempId ? createdTemplate : t).sort((a, b) => {
          try {
            let aTime = 0;
            let bTime = 0;
            if (a.createdAt) {
              if (typeof a.createdAt.toMillis === 'function') {
                aTime = a.createdAt.toMillis();
              } else if (typeof a.createdAt === 'number') {
                aTime = a.createdAt;
              } else if (a.createdAt.seconds) {
                aTime = a.createdAt.seconds * 1000;
              }
            }
            if (b.createdAt) {
              if (typeof b.createdAt.toMillis === 'function') {
                bTime = b.createdAt.toMillis();
              } else if (typeof b.createdAt === 'number') {
                bTime = b.createdAt;
              } else if (b.createdAt.seconds) {
                bTime = b.createdAt.seconds * 1000;
              }
            }
            return bTime - aTime;
          } catch (err) {
            return 0;
          }
        }));
        showToast('Template created successfully', 'success');
      } catch (error) {
        console.error('Error creating template:', error);
        // Rollback optimistic update on error using functional update
        setTemplates(prevTemplates => prevTemplates.filter(t => t.id !== tempId));
        showToast(error.message || 'Error creating template', 'error');
      }
    }
  };
  
  const handleDeleteClick = (id, type) => {
    setItemToDelete({ id, type });
    setShowDeleteModal(true);
  };
  
  const handleDeleteConfirm = async () => {
    if (!itemToDelete.id || !itemToDelete.type) return;
    
    // Optimistic update: Remove item from UI immediately using functional update
    let itemToDeleteData = null;
    if (itemToDelete.type === 'template') {
      setTemplates(prevTemplates => {
        itemToDeleteData = prevTemplates.find(t => t.id === itemToDelete.id);
        return prevTemplates.filter(t => t.id !== itemToDelete.id);
      });
    } else {
      setDocuments(prevDocuments => {
        itemToDeleteData = prevDocuments.find(d => d.id === itemToDelete.id);
        return prevDocuments.filter(d => d.id !== itemToDelete.id);
      });
    }
    
    try {
      if (itemToDelete.type === 'template') {
        await api.templates.delete(itemToDelete.id);
      } else {
        await api.documents.delete(itemToDelete.id);
      }
      showToast('Item deleted successfully', 'success');
      setShowDeleteModal(false);
      setItemToDelete({ id: null, type: null });
    } catch (error) {
      console.error('Error deleting item:', error);
      // Rollback optimistic update on error using functional update
      if (itemToDeleteData) {
        if (itemToDelete.type === 'template') {
          // Restore template with proper sorting
          setTemplates(prevTemplates => [...prevTemplates, itemToDeleteData].sort((a, b) => {
            try {
              let aTime = 0;
              let bTime = 0;
              if (a.createdAt) {
                if (typeof a.createdAt.toMillis === 'function') {
                  aTime = a.createdAt.toMillis();
                } else if (typeof a.createdAt === 'number') {
                  aTime = a.createdAt;
                } else if (a.createdAt.seconds) {
                  aTime = a.createdAt.seconds * 1000;
                }
              }
              if (b.createdAt) {
                if (typeof b.createdAt.toMillis === 'function') {
                  bTime = b.createdAt.toMillis();
                } else if (typeof b.createdAt === 'number') {
                  bTime = b.createdAt;
                } else if (b.createdAt.seconds) {
                  bTime = b.createdAt.seconds * 1000;
                }
              }
              return bTime - aTime;
            } catch (err) {
              return 0;
            }
          }));
        } else {
          // Restore document with proper sorting
          setDocuments(prevDocuments => [...prevDocuments, itemToDeleteData].sort((a, b) => {
            try {
              let aTime = 0;
              let bTime = 0;
              if (a.createdAt) {
                if (typeof a.createdAt.toMillis === 'function') {
                  aTime = a.createdAt.toMillis();
                } else if (typeof a.createdAt === 'number') {
                  aTime = a.createdAt;
                } else if (a.createdAt.seconds) {
                  aTime = a.createdAt.seconds * 1000;
                }
              }
              if (b.createdAt) {
                if (typeof b.createdAt.toMillis === 'function') {
                  bTime = b.createdAt.toMillis();
                } else if (typeof b.createdAt === 'number') {
                  bTime = b.createdAt;
                } else if (b.createdAt.seconds) {
                  bTime = b.createdAt.seconds * 1000;
                }
              }
              return bTime - aTime;
            } catch (err) {
              return 0;
            }
          }));
        }
      }
      // Only show error if it's not a "not found" error (item might already be deleted)
      if (!error.message?.includes('not found') && !error.message?.includes('Not Found')) {
        showToast(error.message || 'Error deleting item', 'error');
      } else {
        // Item already deleted, just close modal
        showToast('Item already deleted', 'info');
        setShowDeleteModal(false);
        setItemToDelete({ id: null, type: null });
      }
    }
  };
  
  // No loading spinner needed - skeleton handles route-level loading
  
  return (
    <div className="fade-in">
      <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-text-dark mb-1">Documents</h1>
          <p className="text-sm sm:text-base text-gray-600">Manage documents and templates</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
          <Button variant="outline" onClick={() => handleOpenTemplateEditor()} className="flex items-center justify-center gap-2 text-sm sm:text-base">
            <FileText size={16} className="sm:w-[18px] sm:h-[18px]" />
            <span className="hidden sm:inline">New Template</span>
            <span className="sm:hidden">Template</span>
          </Button>
          <Button onClick={() => setIsUploadModalOpen(true)} className="flex items-center justify-center gap-2 text-sm sm:text-base">
            <Upload size={16} className="sm:w-[18px] sm:h-[18px]" />
            <span className="hidden sm:inline">Upload Document</span>
            <span className="sm:hidden">Upload</span>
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
              placeholder="Search documents..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus-ring focus:border-primary-end bg-white"
            />
          </div>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-4 py-2.5 border border-gray-300 rounded-lg focus-ring focus:border-primary-end bg-white min-w-[160px]"
          >
            <option value="all">All Types</option>
            <option value="document">Documents</option>
            <option value="template">Templates</option>
          </select>
        </div>
      </Card>
      
      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDocuments.length > 0 ? (
          filteredDocuments.map((doc, index) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="h-full flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-xl ${
                    doc.type === 'template' 
                      ? 'bg-gradient-to-br from-primary-start/10 to-primary-end/10' 
                      : 'bg-gradient-to-br from-accent-start/10 to-accent-end/10'
                  }`}>
                    {doc.type === 'template' ? (
                      <FileText size={24} className="text-primary-end" />
                    ) : (
                      <File size={24} className="text-accent-start" />
                    )}
                  </div>
                  <Badge variant="default">
                    {doc.type === 'template' ? 'Template' : 'Document'}
                  </Badge>
                </div>
                
                <h3 className="font-semibold text-text-dark mb-2 line-clamp-2 min-h-[3rem]">{doc.name}</h3>
                
                <div className="space-y-2 mb-4 text-sm text-gray-600 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">Type:</span>
                    <span className="font-medium capitalize">{doc.type}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">Created:</span>
                    <span className="font-medium">{formatDate(doc.createdAt, preferences.dateFormat)}</span>
                  </div>
                </div>
                
                <div className="flex gap-2 pt-4 border-t border-gray-200">
                  {doc.type === 'template' ? (
                    <button
                      onClick={() => handleOpenTemplateEditor(doc)}
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors text-sm font-medium"
                    >
                      <Edit size={16} className="text-primary-end" />
                      Edit
                    </button>
                  ) : (
                    <>
                      {doc.fileUrl ? (
                        <button
                          onClick={() => {
                            // Get proper download filename
                            let downloadName = 'document';
                            
                            // Priority 1: Always use document name (user entered name) - this is the clean name
                            if (doc.name && doc.name.trim()) {
                              downloadName = doc.name.trim();
                              
                              // Get file extension from contentType first (most reliable)
                              let extension = '';
                              if (doc.contentType === 'application/pdf') {
                                extension = '.pdf';
                              } else if (doc.contentType === 'application/msword') {
                                extension = '.doc';
                              } else if (doc.contentType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
                                extension = '.docx';
                              } else if (doc.originalName) {
                                // Fallback: Extract extension from originalName
                                const originalName = doc.originalName;
                                const lastDotIndex = originalName.lastIndexOf('.');
                                if (lastDotIndex > 0) {
                                  extension = originalName.substring(lastDotIndex);
                                }
                              }
                              
                              // Add extension if not already present
                              if (extension && !downloadName.toLowerCase().endsWith(extension.toLowerCase())) {
                                downloadName += extension;
                              }
                            } 
                            // Priority 2: Use originalName but remove timestamp prefix
                            else if (doc.originalName) {
                              downloadName = doc.originalName;
                              // Remove timestamp prefix (format: "timestamp_filename.ext")
                              // Match pattern: starts with digits, underscore, then filename
                              // Example: "1765274209280_Taskify_Requirements.pdf" -> "Taskify_Requirements.pdf"
                              const timestampMatch = downloadName.match(/^\d+_(.+)$/);
                              if (timestampMatch) {
                                downloadName = timestampMatch[1];
                              }
                            }
                            // Priority 3: Use fileName but remove timestamp prefix
                            else if (doc.fileName) {
                              downloadName = doc.fileName;
                              // Remove timestamp prefix if exists
                              const timestampMatch = downloadName.match(/^\d+_(.+)$/);
                              if (timestampMatch) {
                                downloadName = timestampMatch[1];
                              }
                            }
                            
                            
                            // Force download without opening new tab
                            const link = document.createElement('a');
                            link.href = doc.fileUrl;
                            link.download = downloadName;
                            // Add download attribute to force download
                            link.setAttribute('download', downloadName);
                            document.body.appendChild(link);
                            link.click();
                            document.body.removeChild(link);
                          }}
                          className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors text-sm font-medium"
                          title="Download document"
                        >
                          <Download size={16} className="text-accent-start" />
                          Download
                        </button>
                      ) : (
                        <div className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-gray-400 text-sm">
                          <AlertTriangle size={16} />
                          No file
                        </div>
                      )}
                    </>
                  )}
                  <button
                    onClick={() => handleDeleteClick(doc.id, doc.type)}
                    className="p-2 rounded-lg hover:bg-red-50 transition-colors"
                    title="Delete document"
                  >
                    <Trash2 size={16} className="text-status-error" />
                  </button>
                </div>
              </Card>
            </motion.div>
          ))
        ) : (
          <div className="col-span-full py-12 text-center">
            <p className="text-gray-500">No documents found</p>
          </div>
        )}
        </div>
      
      { /* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.length > 0 ? (
          filteredTemplates.map((template, index) => (
            <motion.div
              key={template.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="h-full flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-primary-start/10 to-primary-end/10">
                    <FileText size={24} className="text-primary-end" />
                  </div>
                  <Badge variant="default">
                    Template
                  </Badge>
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm sm:text-base font-semibold text-text-dark mb-2 truncate">
                    {template.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 mb-4 line-clamp-2">
                    {template.description}
                  </p>
                </div>
                
                <div className="flex gap-2 mt-auto pt-4 border-t border-gray-100">
                  <button
                    onClick={() => handleEditTemplate(template)}
                    className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-xs sm:text-sm text-primary-end hover:bg-primary-end/10 rounded-lg transition-colors"
                  >
                    <Edit size={14} className="sm:w-3.5 sm:h-3.5" />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteClick(template.id, 'template')}
                    className="flex items-center justify-center gap-1.5 px-3 py-2 text-xs sm:text-sm text-status-error hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 size={14} className="sm:w-3.5 sm:h-3.5" />
                    Delete
                  </button>
                </div>
              </Card>
            </motion.div>
          ))
        ) : (
          <div className="col-span-full py-12 text-center">
            <p className="text-gray-500">No templates found</p>
          </div>
        )}
      </div>
      
      {/* Upload Modal */}
      <Modal
        isOpen={isUploadModalOpen}
        onClose={() => {
          if (!uploading) {
            setIsUploadModalOpen(false);
            setFormData({ name: '', type: 'case', description: '', content: '' });
            setSelectedFile(null);
            setErrors({});
            setTouched({});
            setUploadProgress(0);
          }
        }}
        title="Upload Document"
        size="md"
      >
        <form onSubmit={handleUpload} className="space-y-5" noValidate>
          <div>
            <label className="block text-sm font-medium text-text-dark mb-2">
              File {selectedFile && <span className="text-green-600">✓ Selected</span>}
            </label>
            <input
              type="file"
              id="file-upload"
              accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              onChange={handleFileSelect}
              className="hidden"
              disabled={uploading}
            />
            <label
              htmlFor="file-upload"
              className={`block border-2 border-dashed rounded-lg p-6 sm:p-8 text-center transition-colors cursor-pointer group ${
                selectedFile
                  ? 'border-green-400 bg-green-50'
                  : errors.file && touched.file
                  ? 'border-red-300 bg-red-50'
                  : 'border-gray-300 hover:border-primary-end'
              } ${uploading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <Upload size={28} className={`sm:w-8 sm:h-8 mx-auto mb-2 sm:mb-3 transition-colors ${
                selectedFile ? 'text-green-600' : 'text-gray-400 group-hover:text-primary-end'
              }`} />
              {selectedFile ? (
                <div>
                  <p className="text-sm font-medium text-green-700 mb-1">{selectedFile.name}</p>
                  <p className="text-xs text-gray-500">
                    {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              ) : (
                <>
                  <p className="text-xs sm:text-sm text-gray-600 font-medium mb-1">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-xs text-gray-500">PDF, DOC, DOCX (MAX. 10MB)</p>
                </>
              )}
            </label>
            {errors.file && touched.file && (
              <p className="mt-1 text-sm text-red-600">{errors.file}</p>
            )}
            {selectedFile && (
              <button
                type="button"
                onClick={() => {
                  setSelectedFile(null);
                  setErrors(prev => ({ ...prev, file: '' }));
                }}
                className="mt-2 text-sm text-red-600 hover:text-red-700"
                disabled={uploading}
              >
                Remove file
              </button>
            )}
          </div>
          
          {uploading && (
            <div className="space-y-2">
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div
                  className="bg-gradient-to-r from-primary-start to-primary-end h-2.5 rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                ></div>
              </div>
              <p className="text-sm text-gray-600 text-center">
                Uploading... {uploadProgress}%
              </p>
            </div>
          )}
          <Input
            label="Document Name"
            name="name"
            value={formData.name}
            onChange={(e) => handleChange(e, false)}
            onBlur={(e) => handleBlur(e, false)}
            error={touched.name ? errors.name : ''}
            placeholder="Enter document name"
            required
            maxLength={LIMITS.TITLE.max}
          />
          <Select
            label="Document Type"
            name="type"
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
          >
            <option value="case">Case Document</option>
            <option value="client">Client Document</option>
            <option value="general">General Document</option>
          </Select>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button type="submit" className="flex-1" disabled={uploading}>
              {uploading ? 'Uploading...' : 'Upload Document'}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                if (!uploading) {
                  setIsUploadModalOpen(false);
                  setFormData({ name: '', type: 'case', description: '', content: '' });
                  setSelectedFile(null);
                  setErrors({});
                  setTouched({});
                  setUploadProgress(0);
                }
              }}
              className="flex-1"
              disabled={uploading}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
      
      {/* Template Modal */}
      <Modal
        isOpen={isTemplateModalOpen}
        onClose={() => {
          setIsTemplateModalOpen(false);
          setFormData({ name: '', type: 'case', description: '', content: '' });
          setEditingTemplate(null);
        }}
        title={editingTemplate ? 'Edit Template' : 'Create Template'}
        size="lg"
      >
        <form onSubmit={handleCreateTemplate} className="space-y-5" noValidate>
          <Input
            label="Template Name"
            name="name"
            value={formData.name}
            onChange={(e) => handleChange(e, true)}
            onBlur={(e) => handleBlur(e, true)}
            error={touched.name ? errors.name : ''}
            placeholder="Enter template name"
            required
            maxLength={LIMITS.TITLE.max}
          />
          <Input
            label="Description"
            name="description"
            value={formData.description}
            onChange={(e) => handleChange(e, true)}
            onBlur={(e) => handleBlur(e, true)}
            error={touched.description ? errors.description : ''}
            placeholder="Enter template description"
            maxLength={LIMITS.DESCRIPTION.max}
          />
          <div>
            <label className="block text-sm font-medium text-text-dark mb-2">Template Content</label>
            <Textarea
              name="content"
              rows={10}
              value={formData.content || ''}
              onChange={(e) => handleChange(e, true)}
              onBlur={(e) => handleBlur(e, true)}
              error={touched.content ? errors.content : ''}
              placeholder="Enter template content here..."
              className="font-mono text-sm"
              maxLength={LIMITS.NOTES.max}
            />
            <p className="text-xs text-gray-500 mt-1">
              Use this field to write your template content ({(formData.content || '').length}/{LIMITS.NOTES.max} characters)
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button type="submit" className="flex-1">{editingTemplate ? 'Update' : 'Create'} Template</Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setIsTemplateModalOpen(false);
                setFormData({ name: '', type: 'case', description: '', content: '' });
                setEditingTemplate(null);
                setErrors({});
                setTouched({});
              }}
              className="flex-1"
            >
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
          setItemToDelete({ id: null, type: null });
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
              <h3 className="text-lg font-semibold text-text-dark mb-2">
                Are you sure you want to delete this {itemToDelete.type === 'template' ? 'template' : 'document'}?
              </h3>
              <p className="text-sm text-gray-600">
                This action cannot be undone. The {itemToDelete.type === 'template' ? 'template' : 'document'} will be permanently deleted.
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
                setItemToDelete({ id: null, type: null });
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
