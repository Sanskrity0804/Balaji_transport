import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  getFirestoreServices, 
  saveFirestoreService, 
  deleteFirestoreService, 
  seedDefaultServices, 
  getInquiries, 
  updateInquiryStatus, 
  subscribeToLeads,
  deleteInquiry,
  ServiceItem, 
  InquiryItem 
} from '../lib/servicesStore';
import { DEFAULT_SERVICES } from '../data/defaultServicesStatic';
import { 
  Truck, 
  Plus, 
  Edit3, 
  Trash2, 
  Database, 
  FileText, 
  CheckCircle, 
  Clock, 
  Eye, 
  Grid, 
  Activity, 
  Filter, 
  RefreshCw, 
  Search, 
  Sparkles, 
  AlertCircle, 
  UserCheck, 
  Loader2, 
  X,
  PlusCircle,
  HelpCircle,
  Phone,
  ArrowRight,
  Upload,
  Image as ImageIcon
} from 'lucide-react';
import { UserSession } from './LoginModal';
import { isEmailAdmin, getCachedAdminCredentials, saveAdminCredentialsInDb } from '../lib/adminAuth';

interface AdminPanelProps {
  user: UserSession | null;
  onOpenLogin: () => void;
  onNavigateToTab: (tab: 'home' | 'about' | 'services' | 'customer-service') => void;
}

export default function AdminPanel({ user, onOpenLogin, onNavigateToTab }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'services' | 'inquiries' | 'stats' | 'credentials'>('services');
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  
  // Loaders
  const [loadingServices, setLoadingServices] = useState(false);
  const [loadingInquiries, setLoadingInquiries] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  
  // Admin Credentials Form State
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminPassword, setNewAdminPassword] = useState('');

  useEffect(() => {
    if (activeTab === 'credentials') {
      const cached = getCachedAdminCredentials();
      setNewAdminEmail(cached.email);
      setNewAdminPassword(cached.password || '');
    }
  }, [activeTab]);

  const handleUpdateCredentials = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAdminEmail.trim() || !newAdminPassword) {
      setStatusMessage({ type: 'error', text: 'Email and secret key are required.' });
      return;
    }
    if (newAdminPassword.length < 6) {
      setStatusMessage({ type: 'error', text: 'Password must match minimum 6 characters constraint.' });
      return;
    }

    setActionLoading(true);
    try {
      await saveAdminCredentialsInDb(newAdminEmail.trim(), newAdminPassword);
      setStatusMessage({ 
        type: 'success', 
        text: 'Credentials successfully saved! Interface is fully synchronized in real-time.' 
      });
      setTimeout(() => setStatusMessage(null), 4000);
    } catch (err: any) {
      console.error('Update credentials failure:', err);
      setStatusMessage({ 
        type: 'error', 
        text: err.message || 'Permissions issue. Failed to update security settings.' 
      });
      setTimeout(() => setStatusMessage(null), 4000);
    } finally {
      setActionLoading(false);
    }
  };
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  // Search & Filter
  const [serviceSearch, setServiceSearch] = useState('');
  const [inquirySearch, setInquirySearch] = useState('');
  const [inquiryFilter, setInquiryFilter] = useState<'all' | 'Pending' | 'Contacted' | 'Dispatched' | 'Completed'>('all');

  // Form State for Service
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [serviceForm, setServiceForm] = useState<{
    id: string;
    title: string;
    subtitle: string;
    tag: string;
    description: string;
    specs: { label: string; value: string }[];
    highlight: string;
    imageUrl: string;
  }>({
    id: '',
    title: '',
    subtitle: '',
    tag: '',
    description: '',
    specs: [{ label: '', value: '' }],
    highlight: '',
    imageUrl: ''
  });

  const [uploadingImage, setUploadingImage] = useState(false);

  // Check if current user session is admin
  const isAdmin = isEmailAdmin(user?.email);

  // Load all services from Firestore (Inquiries handled in real-time)
  const loadData = async () => {
    if (!isAdmin) return;
    
    setLoadingServices(true);
    try {
      const liveServices = await getFirestoreServices();
      setServices(liveServices);
    } catch (e) {
      console.error('Error loading data in admin panel:', e);
    } finally {
      setLoadingServices(false);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      loadData();
      
      // Start real-time subscription for leads
      setLoadingInquiries(true);
      const unsubscribe = subscribeToLeads(
        (liveLeads) => {
          setInquiries(liveLeads);
          setLoadingInquiries(false);
        },
        (error) => {
          console.error('[BTC Diagnostics] Real-time subscribeToLeads failed in AdminPanel:', error);
          setLoadingInquiries(false);
        }
      );
      
      return () => {
        unsubscribe();
      };
    }
  }, [user]);

  // Handle setting status alerts
  const showAlert = (type: 'success' | 'error', text: string) => {
    setStatusMessage({ type, text });
    setTimeout(() => {
      setStatusMessage(null);
    }, 4000);
  };

  // Seed standard services
  const handleSeedServices = async () => {
    if (!window.confirm('Are you sure you want to seed the default services into your database? This will pre-populate 24 premium services.')) {
      return;
    }
    setActionLoading(true);
    try {
      // Convert StaticServiceItem array to ServiceItem array compatibility
      await seedDefaultServices(DEFAULT_SERVICES);
      showAlert('success', 'Database populated with default services catalog successfully.');
      await loadData();
    } catch (err: any) {
      showAlert('error', 'Seeding failed: ' + err.message);
    } finally {
      setActionLoading(false);
    }
  };

  // Handle service delete
  const handleDeleteService = async (id: string) => {
    if (!window.confirm('Delete this service stream? This action is irreversible.')) {
      return;
    }
    setActionLoading(true);
    try {
      await deleteFirestoreService(id);
      showAlert('success', 'Service stream removed permanently.');
      await loadData();
    } catch (err: any) {
      showAlert('error', 'Deletion failed: ' + err.message);
    } finally {
      setActionLoading(false);
    }
  };

  // Specs form management helpers
  const handleAddSpecField = () => {
    setServiceForm(prev => ({
      ...prev,
      specs: [...prev.specs, { label: '', value: '' }]
    }));
  };

  const handleRemoveSpecField = (index: number) => {
    setServiceForm(prev => ({
      ...prev,
      specs: prev.specs.filter((_, i) => i !== index)
    }));
  };

  const handleSpecChange = (index: number, field: 'label' | 'value', val: string) => {
    const updated = [...serviceForm.specs];
    updated[index][field] = val;
    setServiceForm(prev => ({ ...prev, specs: updated }));
  };

  // Handle service create/update form submit
  const handleServiceFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!serviceForm.title.trim() || !serviceForm.description.trim()) {
      showAlert('error', 'Please provide a title and catalog description.');
      return;
    }

    // Auto-generate URL slug if empty or new
    let formId = serviceForm.id.trim();
    if (!formId) {
      formId = serviceForm.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    }

    if (!formId) {
      showAlert('error', 'Must have a valid stream identifier (ID).');
      return;
    }

    // Clean spec fields
    const activeSpecs = serviceForm.specs.filter(s => s.label.trim() && s.value.trim());

    setActionLoading(true);
    try {
      const payload: ServiceItem = {
        id: formId,
        title: serviceForm.title.trim(),
        subtitle: serviceForm.subtitle.trim(),
        tag: serviceForm.tag.trim() || 'General Freight',
        description: serviceForm.description.trim(),
        specs: activeSpecs,
        highlight: serviceForm.highlight.trim(),
        imageUrl: serviceForm.imageUrl.trim() || 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=800&h=500'
      };

      await saveFirestoreService(payload);
      showAlert('success', editingServiceId ? 'Service stream updated successfully.' : 'New service stream added successfully.');
      setIsFormOpen(false);
      setEditingServiceId(null);
      setServiceForm({
        id: '',
        title: '',
        subtitle: '',
        tag: '',
        description: '',
        specs: [{ label: '', value: '' }],
        highlight: '',
        imageUrl: ''
      });
      await loadData();
    } catch (err: any) {
      showAlert('error', 'Save operation failed: ' + err.message);
    } finally {
      setActionLoading(false);
    }
  };

  // Open form for editing
  const handleStartEdit = (service: ServiceItem) => {
    setEditingServiceId(service.id);
    setServiceForm({
      id: service.id,
      title: service.title,
      subtitle: service.subtitle,
      tag: service.tag,
      description: service.description,
      specs: service.specs.length > 0 ? service.specs : [{ label: '', value: '' }],
      highlight: service.highlight,
      imageUrl: service.imageUrl
    });
    setIsFormOpen(true);
  };

  // Handle local image file loading and compression
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showAlert('error', 'Please select a valid image file (PNG, JPG, or WEBP).');
      return;
    }

    setUploadingImage(true);
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
        const maxDim = 800;

        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const compressedBase64 = canvas.toDataURL('image/jpeg', 0.75);
          setServiceForm(prev => ({ ...prev, imageUrl: compressedBase64 }));
          showAlert('success', 'Image uploaded & compressed to high-efficiency format!');
        } else {
          showAlert('error', 'Failed to compress chosen image.');
        }
        setUploadingImage(false);
      };
      img.onerror = () => {
        showAlert('error', 'Could not parse selected image file.');
        setUploadingImage(false);
      };
      img.src = event.target?.result as string;
    };
    reader.onerror = () => {
      showAlert('error', 'File stream reading error.');
      setUploadingImage(false);
    };
    reader.readAsDataURL(file);
  };

  // Toggle inquiry status
  const handleUpdateInquiry = async (id: string, nextStatus: InquiryItem['status']) => {
    try {
      await updateInquiryStatus(id, nextStatus);
      showAlert('success', `Booking status updated to ${nextStatus}.`);
      await loadData();
    } catch (err: any) {
      showAlert('error', 'Status modification failed: ' + err.message);
    }
  };

  // Image presets
  const imagePresets = [
    { name: 'Containers', url: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=800&h=500' },
    { name: 'Heavy Trailers', url: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=800&h=500' },
    { name: 'Warehouse & Logistics', url: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800&h=500' },
    { name: 'Construction & Site', url: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800&h=500' },
    { name: 'Cargo Fleet', url: 'https://images.unsplash.com/photo-1516575385004-7027d43a0515?auto=format&fit=crop&q=80&w=800&h=500' },
    { name: 'Loading Dock', url: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&q=80&w=800&h=500' },
    { name: 'Harbor Cranes', url: 'https://images.unsplash.com/photo-1542435503-956c469947f6?auto=format&fit=crop&q=80&w=800&h=500' },
    { name: 'Transit Logistics', url: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&q=80&w=800&h=500' }
  ];

  // Filtering services & inquiries lists
  const filteredServices = services.filter(s => 
    s.title.toLowerCase().includes(serviceSearch.toLowerCase()) || 
    s.tag.toLowerCase().includes(serviceSearch.toLowerCase()) ||
    s.description.toLowerCase().includes(serviceSearch.toLowerCase())
  );

  const filteredInquiries = inquiries.filter(i => {
    const matchesSearch = 
      i.name.toLowerCase().includes(inquirySearch.toLowerCase()) ||
      i.phone.toLowerCase().includes(inquirySearch.toLowerCase()) ||
      i.fromCity.toLowerCase().includes(inquirySearch.toLowerCase()) ||
      i.toCity.toLowerCase().includes(inquirySearch.toLowerCase());
    
    const matchesFilter = inquiryFilter === 'all' || i.status === inquiryFilter;
    return matchesSearch && matchesFilter;
  });

  // Calculate high-fidelity stats
  const statPending = inquiries.filter(i => i.status === 'Pending').length;
  const statCompleted = inquiries.filter(i => i.status === 'Completed').length;
  const statDispatched = inquiries.filter(i => i.status === 'Dispatched').length;
  const statContacted = inquiries.filter(i => i.status === 'Contacted').length;

  return (
    <div className="bg-slate-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Banner Notification Bar */}
        <AnimatePresence>
          {statusMessage && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`fixed top-6 right-6 z-50 flex items-center gap-3 px-5 py-4 rounded-2xl shadow-xl border ${
                statusMessage.type === 'success' 
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800' 
                  : 'bg-rose-50 border-rose-200 text-rose-800'
              }`}
            >
              {statusMessage.type === 'success' ? (
                <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
              ) : (
                <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
              )}
              <span className="text-xs font-black">{statusMessage.text}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Outer Unauthorized State Block */}
        {!isAdmin ? (
          <div className="max-w-2xl mx-auto bg-white p-10 rounded-3xl border border-zinc-200 text-center space-y-8 shadow-xs">
            <div className="w-16 h-16 rounded-2xl bg-orange-100 flex items-center justify-center mx-auto text-[#F97316]">
              <UserCheck className="w-8 h-8" />
            </div>
            <div className="space-y-3">
              <h1 className="text-2xl font-black text-[#1E3A8A]">Logistics Administration Portal</h1>
              <p className="text-xs text-zinc-500 font-medium leading-relaxed max-w-md mx-auto">
                Secure executive segment restricted to accredited Balaji Transport Company admins. To operate, sign in using your verified console user account.
              </p>
            </div>

            <div className="p-4 bg-[#1E3A8A]/5 border border-[#1E3A8A]/10 rounded-2xl max-w-md mx-auto">
              <p className="text-[10px] text-zinc-400 font-extrabold uppercase tracking-widest text-[#1E3A8A]">Registered Credentials</p>
              <div className="mt-2 text-xs font-bold text-left space-y-1.5 max-w-xs mx-auto text-zinc-600 font-mono">
                <p>Email: <span className="text-[#F97316]">{getCachedAdminCredentials().email}</span></p>
                <p>Password: <span className="text-[#F97316]">{getCachedAdminCredentials().password}</span></p>
              </div>
              <p className="text-[9px] text-zinc-400 font-bold mt-3 leading-relaxed">
                * If the dynamic account is not registered in your auth instance yet, select "Sign Up" in the client dialog and input these credentials.
              </p>
            </div>

            <button
              onClick={onOpenLogin}
              className="px-8 py-3.5 bg-[#F97316] hover:bg-[#ea580c] text-white font-extrabold rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer shadow-sm hover:shadow-md inline-block"
            >
              Authenticate Admin Session
            </button>
          </div>
        ) : (
          
          /* Admin Authorized State */
          <div className="space-y-8">
            
            {/* Header Area */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-8 rounded-3xl border border-zinc-150 shadow-2xs">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 bg-orange-100 text-[#F97316] border border-orange-200 rounded text-[9px] uppercase font-black tracking-widest">
                    HQ Secure Channel
                  </span>
                  <span className="flex items-center gap-1 text-[9px] font-black text-emerald-600 bg-emerald-50 border border-emerald-100 px-1.5 py-0.5 rounded">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    LIVE FIRESTORE
                  </span>
                </div>
                <h1 className="text-2xl font-black text-[#1E3A8A]">Balaji Operations Console</h1>
                <p className="text-xs text-zinc-400 font-bold">
                  Managing routes, dynamic services catalog, and client inquiries for account <span className="text-[#1E3A8A] font-extrabold">{user?.email}</span>.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={loadData}
                  className="flex items-center gap-1.5 px-3.5 py-2 border border-zinc-200 bg-white hover:bg-zinc-50 rounded-xl text-xs font-bold text-zinc-600 transition-all cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Refresh DB Entries</span>
                </button>
                <button
                  onClick={() => setIsFormOpen(true)}
                  className="flex items-center gap-1.5 px-4 py-2 bg-[#1E3A8A] hover:bg-[#11255e] text-white rounded-xl text-xs font-black transition-all cursor-pointer"
                >
                  <Plus className="w-4 h-4 text-[#F97316]" strokeWidth={3} />
                  <span>Add Service Stream</span>
                </button>
              </div>
            </div>

            {/* Stats Dashboard Bento Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              <div className="bg-white p-6 rounded-3xl border border-zinc-150 shadow-2xs flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-orange-50 text-[#F97316] flex items-center justify-center shrink-0">
                  <Truck className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] text-zinc-400 font-extrabold uppercase tracking-widest">Active Services</p>
                  <p className="text-xl font-black text-[#1E3A8A]">{services.length}</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-zinc-150 shadow-2xs flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] text-zinc-400 font-extrabold uppercase tracking-widest">Total Inquiries</p>
                  <p className="text-xl font-black text-[#1E3A8A]">{inquiries.length}</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-zinc-150 shadow-2xs flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] text-zinc-400 font-extrabold uppercase tracking-widest">Pending Review</p>
                  <p className="text-xl font-black text-amber-600">{statPending}</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-zinc-150 shadow-2xs flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] text-zinc-400 font-extrabold uppercase tracking-widest">Completed Jobs</p>
                  <p className="text-xl font-black text-emerald-600">{statCompleted}</p>
                </div>
              </div>

            </div>

            {/* Main Tabs Navigation */}
            <div className="flex border-b border-zinc-200">
              <button
                onClick={() => setActiveTab('services')}
                className={`px-6 py-3.5 text-xs font-black border-b-2 transition-all uppercase tracking-wider cursor-pointer ${
                  activeTab === 'services' 
                    ? 'border-[#F97316] text-[#F97316]' 
                    : 'border-transparent text-zinc-400 hover:text-[#1E3A8A]'
                }`}
              >
                Catalog Streams ({services.length})
              </button>
              <button
                onClick={() => setActiveTab('inquiries')}
                className={`px-6 py-3.5 text-xs font-black border-b-2 transition-all uppercase tracking-wider cursor-pointer ${
                  activeTab === 'inquiries' 
                    ? 'border-[#F97316] text-[#F97316]' 
                    : 'border-transparent text-zinc-400 hover:text-[#1E3A8A]'
                }`}
              >
                Inquiry Log Box ({inquiries.length})
              </button>
              <button
                onClick={() => setActiveTab('stats')}
                className={`px-6 py-3.5 text-xs font-black border-b-2 transition-all uppercase tracking-wider cursor-pointer ${
                  activeTab === 'stats' 
                    ? 'border-[#F97316] text-[#F97316]' 
                    : 'border-transparent text-zinc-400 hover:text-[#1E3A8A]'
                }`}
              >
                Admin Statistics & Seeds
              </button>
              <button
                onClick={() => setActiveTab('credentials')}
                className={`px-6 py-3.5 text-xs font-black border-b-2 transition-all uppercase tracking-wider cursor-pointer ${
                  activeTab === 'credentials' 
                    ? 'border-[#F97316] text-[#F97316]' 
                    : 'border-transparent text-zinc-400 hover:text-[#1E3A8A]'
                }`}
              >
                Admin Credentials
              </button>
            </div>

            {/* TAB CONTENTS */}
            <div className="space-y-6">
              
              {/* SERVICE STREAM TAB */}
              {activeTab === 'services' && (
                <div className="space-y-6">
                  
                  {/* Search and control bar */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-zinc-150">
                    <div className="relative w-full sm:max-w-md">
                      <Search className="absolute left-3.1 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                      <input 
                        type="text" 
                        value={serviceSearch}
                        onChange={(e) => setServiceSearch(e.target.value)}
                        placeholder="Search service title, tags, or summaries..."
                        className="w-full pl-9 pr-4 py-2 border border-zinc-200 rounded-xl text-xs font-bold text-zinc-600 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] placeholder-zinc-350"
                      />
                    </div>
                    {services.length === 0 && !loadingServices && (
                      <div className="shrink-0">
                        <button
                          onClick={handleSeedServices}
                          className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-[11px] uppercase tracking-widest rounded-xl transition-all cursor-pointer shadow-xs"
                        >
                          <Database className="w-3.5 h-3.5" />
                          <span>Seed Default Catalog</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {loadingServices ? (
                    <div className="py-24 text-center">
                      <Loader2 className="w-8 h-8 text-[#1E3A8A] animate-spin mx-auto mb-4" />
                      <p className="text-xs text-zinc-400 font-bold">Accessing cloud storage...</p>
                    </div>
                  ) : services.length === 0 ? (
                    <div className="bg-white p-16 rounded-3xl border border-zinc-200 text-center space-y-6 max-w-xl mx-auto">
                      <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-zinc-400">
                        <HelpCircle className="w-6 h-6" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-md font-extrabold text-[#1E3A8A]">No dynamic services configured</h3>
                        <p className="text-xs text-zinc-400 font-bold leading-relaxed">
                          Your Firestore database is currently empty. The webpage is fallback-loading beautiful default items, but you can seed your database with our professional pre-designed transport items now.
                        </p>
                      </div>
                      <button
                        onClick={handleSeedServices}
                        className="px-6 py-3 bg-[#1E3A8A] hover:bg-[#11255e] text-white text-[10px] uppercase font-black tracking-widest rounded-xl transition-all cursor-pointer"
                      >
                        Seed Default Catalog (24 Streams)
                      </button>
                    </div>
                  ) : (
                    
                    /* Dynamic List Grid */
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {filteredServices.map(service => (
                        <div key={service.id} className="bg-white rounded-3xl border border-zinc-150 overflow-hidden shadow-2xs hover:shadow-xs hover:border-zinc-350 transition-all flex flex-col justify-between">
                          <div>
                            {/* Header image preview */}
                            <div className="h-40 bg-zinc-100 relative overflow-hidden">
                              <img 
                                src={service.imageUrl} 
                                alt={service.title} 
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute top-3 left-3 px-2 py-1 bg-white/90 backdrop-blur-xs border border-zinc-200 rounded-lg text-[9px] uppercase font-black text-[#1E3A8A]">
                                {service.tag}
                              </div>
                            </div>

                            {/* Body content */}
                            <div className="p-5 space-y-3">
                              <div>
                                <h3 className="text-sm font-extrabold text-[#1E3A8A] line-clamp-1">{service.title}</h3>
                                <p className="text-[10px] text-zinc-400 font-bold truncate">{service.subtitle}</p>
                              </div>

                              <p className="text-xs text-zinc-500 font-semibold line-clamp-3 leading-relaxed">
                                {service.description}
                              </p>

                              {/* Spec Snapshot */}
                              {service.specs && service.specs.length > 0 && (
                                <div className="pt-2 border-t border-zinc-100 flex flex-wrap gap-1.5">
                                  {service.specs.slice(0, 2).map((sp, sIdx) => (
                                    <span key={sIdx} className="text-[9px] font-black bg-slate-50 border border-zinc-200 text-zinc-500 px-2 py-0.5 rounded">
                                      {sp.label}: {sp.value}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Control Footer */}
                          <div className="px-5 py-4 bg-slate-50/70 border-t border-zinc-100 flex items-center justify-between gap-2">
                            <span className="text-[9px] text-zinc-400 font-mono">ID: {service.id}</span>
                            <div className="flex gap-1.5">
                              <button
                                onClick={() => handleStartEdit(service)}
                                className="p-2 border border-blue-200 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition-all cursor-pointer"
                                title="Edit Catalog Content"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteService(service.id)}
                                className="p-2 border border-red-200 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-all cursor-pointer"
                                title="Delete Stream"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                </div>
              )}

              {/* INQUIRIES TAB */}
              {activeTab === 'inquiries' && (
                <div className="space-y-6">
                  
                  {/* Filters header */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-zinc-150 shadow-2xs">
                    <div className="relative w-full md:max-w-md">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                      <input 
                        type="text" 
                        value={inquirySearch}
                        onChange={(e) => setInquirySearch(e.target.value)}
                        placeholder="Search inquiries by name, city, phone..."
                        className="w-full pl-9 pr-4 py-2 border border-zinc-200 rounded-xl text-xs font-bold text-zinc-600 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] placeholder-zinc-300"
                      />
                    </div>

                    {/* Filter Segment */}
                    <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
                      {(['all', 'Pending', 'Contacted', 'Dispatched', 'Completed'] as const).map(option => (
                        <button
                          key={option}
                          onClick={() => setInquiryFilter(option)}
                          className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer ${
                            inquiryFilter === option 
                              ? 'bg-white text-[#1E3A8A] shadow-xs' 
                              : 'text-zinc-500 hover:text-[#1E3A8A]'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  {loadingInquiries ? (
                    <div className="py-24 text-center">
                      <Loader2 className="w-8 h-8 text-[#1E3A8A] animate-spin mx-auto mb-4" />
                      <p className="text-xs text-zinc-400 font-bold">Accessing logged queries...</p>
                    </div>
                  ) : filteredInquiries.length === 0 ? (
                    <div className="bg-white p-16 rounded-3xl border border-zinc-150 text-center space-y-4 max-w-md mx-auto shadow-2xs">
                      <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center mx-auto text-zinc-300">
                        <Filter className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-extrabold text-[#1E3A8A]">No inquiries matched criteria</h4>
                        <p className="text-xs text-zinc-400 font-bold leading-relaxed mt-1">
                          No booking queries found matching the search strings or status flags requested.
                        </p>
                      </div>
                    </div>
                  ) : (
                    
                    /* Inquiry Items Lists */
                    <div className="space-y-4">
                      {filteredInquiries.map((inq) => (
                        <div key={inq.id} className="bg-white rounded-3xl border border-zinc-150 overflow-hidden shadow-2xs hover:border-zinc-300 transition-all p-6 relative flex flex-col md:flex-row justify-between gap-6">
                          
                          {/* Main snapshot info */}
                          <div className="space-y-4 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-xs font-black text-[#1E3A8A] bg-[#1E3A8A]/5 border border-[#1E3A8A]/10 px-2.5 py-1 rounded-xl">
                                {inq.bookingId || 'BTC-GTS-4859'}
                              </span>
                              <span className={`text-[9px] uppercase font-black px-2 py-0.5 rounded border ${
                                inq.status === 'Pending' 
                                  ? 'bg-amber-50 text-amber-700 border-amber-200' 
                                  : inq.status === 'Contacted' 
                                  ? 'bg-blue-50 text-blue-700 border-blue-200'
                                  : inq.status === 'Dispatched' 
                                  ? 'bg-orange-50 text-orange-700 border-orange-200'
                                  : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              }`}>
                                {inq.status}
                              </span>
                              <span className="text-[10px] text-zinc-400 font-bold">
                                {inq.createdAt ? new Date(inq.createdAt).toLocaleString() : 'Just Now'}
                              </span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pb-3 border-b border-zinc-100">
                              <div>
                                <p className="text-[9px] uppercase tracking-wider text-zinc-450 font-black">Client Name</p>
                                <p className="text-xs font-black text-[#1E3A8A] mt-0.5">{inq.name}</p>
                              </div>
                              <div>
                                <p className="text-[9px] uppercase tracking-wider text-zinc-450 font-black">Contact Phone</p>
                                <a href={`tel:${inq.phone}`} className="text-xs font-black text-[#F97316] hover:underline flex items-center gap-1 mt-0.5">
                                  <Phone className="w-3 h-3" />
                                  <span>{inq.phone}</span>
                                </a>
                              </div>
                              <div>
                                <p className="text-[9px] uppercase tracking-wider text-zinc-450 font-black">Route Stream</p>
                                <p className="text-xs font-black text-zinc-600 flex items-center gap-1.5 mt-0.5">
                                  <span>{inq.fromCity}</span>
                                  <ArrowRight className="w-3 h-3 text-zinc-400" />
                                  <span>{inq.toCity}</span>
                                </p>
                              </div>
                            </div>

                            <div>
                              <p className="text-[9px] uppercase tracking-wider text-zinc-450 font-black">Message / Consignment Details</p>
                              <p className="text-xs text-zinc-500 font-bold leading-relaxed mt-1 italic">
                                "{inq.message || 'No extra requirements specified.'}"
                              </p>
                            </div>
                          </div>

                          {/* Quick Admin Actions */}
                          <div className="shrink-0 flex md:flex-col justify-end items-end gap-2.5 pt-4 md:pt-0 border-t md:border-t-0 border-zinc-100">
                            <p className="text-[9px] text-zinc-400 font-extrabold uppercase tracking-widest hidden md:block">Update Booking Status</p>
                            <div className="flex flex-wrap gap-1">
                              {(['Pending', 'Contacted', 'Dispatched', 'Completed'] as const).map(st => (
                                <button
                                  key={st}
                                  onClick={() => inq.id && handleUpdateInquiry(inq.id, st)}
                                  disabled={inq.status === st}
                                  className={`px-2.5 py-1.5 rounded-lg text-[9px] font-black uppercase transition-all cursor-pointer ${
                                    inq.status === st 
                                      ? 'bg-zinc-850 text-zinc-800 font-black bg-zinc-100 border border-zinc-300 cursor-not-allowed' 
                                      : 'bg-[#1E3A8A]/5 hover:bg-[#1E3A8A]/10 border border-[#1E3A8A]/10 text-[#1E3A8A]'
                                  }`}
                                >
                                  {st}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                </div>
              )}

              {/* STATS & SEED TAB */}
              {activeTab === 'stats' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  
                  {/* Stats Card */}
                  <div className="bg-white p-8 rounded-3xl border border-zinc-150 space-y-6 shadow-2xs">
                    <h3 className="text-md font-extrabold text-[#1E3A8A] flex items-center gap-2">
                      <Activity className="w-5 h-5 text-[#F97316]" />
                      <span>Operations Summary</span>
                    </h3>

                    <div className="space-y-4">
                      <div className="flex justify-between items-center py-2.5 border-b border-zinc-100">
                        <span className="text-xs font-bold text-zinc-500">Cataloged Dynamic Streams</span>
                        <span className="text-xs font-black text-[#1E3A8A] bg-zinc-50 border border-zinc-200 px-2.5 py-1 rounded-lg">
                          {services.length} active
                        </span>
                      </div>
                      <div className="flex justify-between items-center py-2.5 border-b border-zinc-100">
                        <span className="text-xs font-bold text-zinc-500">Unresolved/Pending Review</span>
                        <span className="text-xs font-black text-amber-600 bg-amber-50 border border-amber-201 px-2.5 py-1 rounded-lg">
                          {statPending} tickets
                        </span>
                      </div>
                      <div className="flex justify-between items-center py-2.5 border-b border-zinc-100">
                        <span className="text-xs font-bold text-zinc-500">Contacted / Working Client Logs</span>
                        <span className="text-xs font-black text-blue-600 bg-blue-50 border border-blue-201 px-2.5 py-1 rounded-lg">
                          {statContacted} tickets
                        </span>
                      </div>
                      <div className="flex justify-between items-center py-2.5 border-b border-zinc-100">
                        <span className="text-xs font-bold text-zinc-500">Active Highway Cargo Dispatches</span>
                        <span className="text-xs font-black text-orange-600 bg-orange-50 border border-orange-201 px-2.5 py-1 rounded-lg">
                          {statDispatched} dispatches
                        </span>
                      </div>
                      <div className="flex justify-between items-center py-2.5">
                        <span className="text-xs font-bold text-zinc-500">Archived/Completed Shipments</span>
                        <span className="text-xs font-black text-emerald-600 bg-emerald-50 border border-emerald-201 px-2.5 py-1 rounded-lg">
                          {statCompleted} success
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Seed & Admin control database */}
                  <div className="bg-white p-8 rounded-3xl border border-zinc-150 space-y-6 shadow-2xs">
                    <h3 className="text-md font-extrabold text-[#1E3A8A] flex items-center gap-2">
                      <Database className="w-5 h-5 text-orange-500" />
                      <span>Dynamic Workspace Management</span>
                    </h3>
                    <p className="text-xs text-zinc-500 font-medium leading-relaxed">
                      Seed initial Balaji industry routes directly into your cloud Firestore database. This allows rapid testing of dynamic dashboard creation without building everything yourself.
                    </p>

                    <div className="p-4 bg-orange-50/70 border border-orange-200/50 rounded-2xl space-y-2">
                      <h4 className="text-[10px] uppercase tracking-wider text-[#F97316] font-black">Authorized Callback Domains</h4>
                      <p className="text-[11px] text-zinc-500 font-bold leading-relaxed">
                        To test this on your local system or live web pages, ensure the development and production domains are specified as verified referrers in your Google Firebase Console (Authentication &gt; Settings &gt; Authorized Domains).
                      </p>
                      <div className="pt-2">
                        <code className="text-[10px] bg-white border border-orange-200/60 font-mono text-[#1E3A8A] px-2 py-1 rounded block select-all">
                          ais-dev-dsnmb7hsau4nyionophaai-843727427544.asia-east1.run.app
                        </code>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3 pt-2">
                      <button
                        onClick={handleSeedServices}
                        disabled={actionLoading}
                        className="flex items-center gap-2 px-5 py-3.5 bg-[#F97316] hover:bg-[#ea580c] text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-xs disabled:opacity-50"
                      >
                        <Sparkles className="w-4 h-4 text-white" />
                        <span>Seed Predefined Catalog</span>
                      </button>
                    </div>
                  </div>

                </div>
              )}

              {/* ADMIN CREDENTIALS TAB */}
              {activeTab === 'credentials' && (
                <div className="max-w-xl mx-auto bg-white p-8 rounded-3xl border border-zinc-150 space-y-6 shadow-2xs">
                  <div className="space-y-1.5 border-b border-zinc-100 pb-4">
                    <h3 className="text-md font-extrabold text-[#1E3A8A] flex items-center gap-2">
                      <UserCheck className="w-5 h-5 text-[#F97316]" />
                      <span>Configure Administrative Credentials</span>
                    </h3>
                    <p className="text-xs text-zinc-400 font-semibold">
                      Update the primary email ID and secret console password. These credentials synchronise directly in real-time across all operational interfaces.
                    </p>
                  </div>

                  <form onSubmit={handleUpdateCredentials} className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-bold tracking-wider text-zinc-500 block">
                        Admin Email ID Account <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="email"
                        value={newAdminEmail}
                        onChange={(e) => setNewAdminEmail(e.target.value)}
                        placeholder="e.g. info@balajitransportcompany.in"
                        className="w-full px-3.5 py-2.5 bg-zinc-50 border border-zinc-200 focus:border-[#F97316] focus:bg-white focus:outline-none rounded-xl text-xs font-bold transition-all"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-bold tracking-wider text-zinc-500 block">
                        New Secret Password <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          value={newAdminPassword}
                          onChange={(e) => setNewAdminPassword(e.target.value)}
                          placeholder="Enter robust key (minimum 6 characters)"
                          className="w-full px-3.5 py-2.5 bg-zinc-50 border border-zinc-200 focus:border-[#F97316] focus:bg-white focus:outline-none rounded-xl text-xs font-bold transition-all font-mono"
                          required
                          minLength={6}
                        />
                      </div>
                    </div>

                    <p className="text-[10px] text-zinc-400 font-bold leading-relaxed bg-slate-50 p-3 rounded-xl border border-zinc-150">
                      <strong>* SECURITY NOTE:</strong> Updating credentials writes directly to the Firestore security gateway of Balaji Transport Company. When changed, your active admin privileges will automatically adjust.
                    </p>

                    <button
                      type="submit"
                      disabled={actionLoading}
                      className="w-full flex items-center justify-center gap-2 px-5 py-3.5 bg-[#1E3A8A] hover:bg-[#11255e] text-white font-black text-xs uppercase tracking-widest rounded-xl transition-all cursor-pointer shadow-sm hover:shadow-md disabled:opacity-50"
                    >
                      {actionLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                      <span>Save Operational Credentials</span>
                    </button>
                  </form>
                </div>
              )}

            </div>

          </div>
        )}

      </div>

      {/* FORM MODAL PANEL (ADD / EDIT SERVICE) */}
      <AnimatePresence>
        {isFormOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFormOpen(false)}
              className="fixed inset-0 bg-[#1E3A8A]/45 backdrop-blur-xs"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-white w-full max-w-3xl rounded-3xl border border-zinc-200 shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col justify-between"
            >
              {/* Modal Header */}
              <div className="px-6 py-5 border-b border-zinc-150 flex items-center justify-between bg-slate-50">
                <div>
                  <h3 className="text-base font-extrabold text-[#1E3A8A]">
                    {editingServiceId ? 'Update Service Stream' : 'Register New Service Stream'}
                  </h3>
                  <p className="text-[10px] text-zinc-400 font-bold mt-0.5">
                    Configure high-priority shipping, custom titles, photos, specifications, and highlights.
                  </p>
                </div>
                <button 
                  onClick={() => setIsFormOpen(false)}
                  className="p-1.5 hover:bg-zinc-200 rounded-lg transition-all text-zinc-450 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <form onSubmit={handleServiceFormSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold tracking-wider text-zinc-550">
                      Service Stream ID <span className="text-zinc-400">(Leave blank to auto-generate slug)</span>
                    </label>
                    <input 
                      type="text" 
                      value={serviceForm.id}
                      onChange={(e) => setServiceForm(prev => ({ ...prev, id: e.target.value }))}
                      placeholder="e.g. general-cargo-trailer"
                      disabled={!!editingServiceId}
                      className="w-full px-3.5 py-2.5 border border-zinc-200 rounded-xl text-xs font-bold text-zinc-600 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/50 bg-slate-50/50 disabled:bg-slate-100 disabled:cursor-not-allowed placeholder-zinc-300"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold tracking-wider text-zinc-550">
                      Category Tag Accent <span className="text-rose-500">*</span>
                    </label>
                    <input 
                      type="text" 
                      value={serviceForm.tag}
                      onChange={(e) => setServiceForm(prev => ({ ...prev, tag: e.target.value }))}
                      placeholder="e.g. Secure Delivery, Heavy Duty, NCR Cargo"
                      required
                      className="w-full px-3.5 py-2.5 border border-zinc-200 rounded-xl text-xs font-bold text-zinc-600 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/50 placeholder-zinc-300"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold tracking-wider text-zinc-550">
                      Service Primary Title <span className="text-rose-500">*</span>
                    </label>
                    <input 
                      type="text" 
                      value={serviceForm.title}
                      onChange={(e) => setServiceForm(prev => ({ ...prev, title: e.target.value }))}
                      placeholder="e.g. Heavy Duty Crane Moving"
                      required
                      className="w-full px-3.5 py-2.5 border border-zinc-200 rounded-xl text-xs font-bold text-zinc-600 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/50 placeholder-zinc-300"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold tracking-wider text-zinc-550">
                      Service Descriptive Subtitle
                    </label>
                    <input 
                      type="text" 
                      value={serviceForm.subtitle}
                      onChange={(e) => setServiceForm(prev => ({ ...prev, subtitle: e.target.value }))}
                      placeholder="e.g. Secure hydraulic pullers & crane assembly transport"
                      className="w-full px-3.5 py-2.5 border border-zinc-200 rounded-xl text-xs font-bold text-zinc-600 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/50 placeholder-zinc-300"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-[10px] uppercase font-bold tracking-wider text-zinc-550 block mb-1.5">
                      Service Stream Image Cover <span className="text-[#F97316] font-black">*</span>
                    </label>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Left: Input fields or file upload selector */}
                      <div className="space-y-3">
                        <div className="border border-dashed border-zinc-200 hover:border-[#F97316] bg-slate-50/50 p-4 rounded-2xl flex flex-col items-center justify-center text-center transition-all">
                          {uploadingImage ? (
                            <Loader2 className="w-5 h-5 text-[#F97316] animate-spin mb-1.5" />
                          ) : (
                            <Upload className="w-5 h-5 text-[#F97316] mb-1.5" />
                          )}
                          <span className="text-[10px] font-black text-zinc-600 uppercase tracking-wide">Upload Local Photo</span>
                          <span className="text-[9px] text-zinc-400 font-bold mb-2">PNG, JPG or WEBP up to 5MB (compressed on load)</span>
                          
                          <label className="px-3 py-1.5 bg-[#1E3A8A] hover:bg-[#11255e] text-white text-[9px] uppercase font-bold tracking-wider rounded-lg cursor-pointer transition-all inline-block">
                            Browse Files
                            <input 
                              type="file" 
                              accept="image/*" 
                              onChange={handleImageUpload} 
                              className="hidden" 
                            />
                          </label>
                        </div>
                        
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[9px] uppercase font-black text-zinc-400">
                            URL:
                          </span>
                          <input 
                            type="url" 
                            value={serviceForm.imageUrl}
                            onChange={(e) => setServiceForm(prev => ({ ...prev, imageUrl: e.target.value }))}
                            placeholder="Or paste direct image URL link..."
                            className="w-full pl-12 pr-4 py-2.5 border border-zinc-200 bg-white rounded-xl text-xs font-bold text-zinc-650 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/50 placeholder-zinc-300 font-mono text-[10px]"
                          />
                        </div>
                      </div>

                      {/* Right: Live Frame Preview */}
                      <div className="border border-zinc-150 bg-slate-100 rounded-2xl overflow-hidden relative min-h-[140px] flex items-center justify-center col-span-1">
                        {serviceForm.imageUrl ? (
                          <>
                            <img 
                              src={serviceForm.imageUrl} 
                              alt="Live cover preview" 
                              className="absolute inset-0 w-full h-full object-cover animate-fade-in"
                              referrerPolicy="no-referrer"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=800&h=500';
                              }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-3">
                              <span className="text-[10px] font-black text-white/90 truncate max-w-full">
                                {serviceForm.title || 'Untitled Stream'}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => setServiceForm(prev => ({ ...prev, imageUrl: '' }))}
                              className="absolute top-2 right-2 p-1.5 bg-black/60 hover:bg-black text-white rounded-lg transition-all cursor-pointer"
                              title="Clear visual cover"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </>
                        ) : (
                          <div className="text-center p-4 space-y-1">
                            <ImageIcon className="w-6 h-6 text-zinc-300 mx-auto" />
                            <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">No Visual Assigned</p>
                            <p className="text-[9px] text-zinc-450 leading-relaxed max-w-[180px] mx-auto font-medium">Select a preset below, input a web URL, or upload a custom transport image.</p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Preset suggestions */}
                    <div className="flex flex-wrap items-center gap-1.5 pt-2">
                      <span className="text-[9px] text-zinc-450 font-extrabold uppercase tracking-wide mr-1">Design Presets:</span>
                      {imagePresets.map(preset => {
                        const isSelected = serviceForm.imageUrl === preset.url;
                        return (
                          <button
                            type="button"
                            key={preset.name}
                            onClick={() => setServiceForm(prev => ({ ...prev, imageUrl: preset.url }))}
                            className={`text-[9px] font-black px-2 py-0.5 rounded cursor-pointer transition-all border ${
                              isSelected 
                                ? 'bg-orange-50 border-[#F97316] text-[#F97316]' 
                                : 'bg-white border-zinc-200 text-zinc-500 hover:border-zinc-300 hover:text-zinc-700'
                            }`}
                          >
                            {preset.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold tracking-wider text-zinc-550 font-sans">
                    Core Catalog Description Context <span className="text-rose-500">*</span>
                  </label>
                  <textarea 
                    value={serviceForm.description}
                    onChange={(e) => setServiceForm(prev => ({ ...prev, description: e.target.value }))}
                    rows={3}
                    placeholder="State full operational capability, load handling guidelines, and security details..."
                    required
                    className="w-full px-3.5 py-2.5 border border-zinc-200 rounded-xl text-xs font-bold text-zinc-600 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/50 placeholder-zinc-300"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold tracking-wider text-zinc-550">
                    Security/Operational Highlight Keynote
                  </label>
                  <input 
                    type="text" 
                    value={serviceForm.highlight}
                    onChange={(e) => setServiceForm(prev => ({ ...prev, highlight: e.target.value }))}
                    placeholder="e.g. 100% weather sealing with direct insurance coverage logs"
                    className="w-full px-3.5 py-2.5 border border-zinc-200 rounded-xl text-xs font-bold text-zinc-600 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/50 placeholder-zinc-300"
                  />
                </div>

                {/* specifications dynamic fields */}
                <div className="space-y-3 p-4 bg-slate-50 rounded-2xl border border-zinc-200/60">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-extrabold tracking-wider text-[#1E3A8A] block">
                      Technical Specs Fields
                    </span>
                    <button
                      type="button"
                      onClick={handleAddSpecField}
                      className="flex items-center gap-1 text-[9px] font-black text-[#F97316] uppercase hover:underline cursor-pointer"
                    >
                      <PlusCircle className="w-3.5 h-3.5" />
                      <span>Add Spec Field</span>
                    </button>
                  </div>

                  <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
                    {serviceForm.specs.map((sp, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <input 
                          type="text" 
                          value={sp.label}
                          onChange={(e) => handleSpecChange(idx, 'label', e.target.value)}
                          placeholder="Label (e.g. Max Load, Target)"
                          className="flex-1 px-3 py-2 border border-zinc-200 bg-white rounded-xl text-xs font-bold text-zinc-600 focus:outline-none focus:ring-1 focus:ring-blue-400 placeholder-zinc-300"
                        />
                        <input 
                          type="text" 
                          value={sp.value}
                          onChange={(e) => handleSpecChange(idx, 'value', e.target.value)}
                          placeholder="Value (e.g. 60 Tons, All India)"
                          className="flex-1 px-3 py-2 border border-zinc-200 bg-white rounded-xl text-xs font-bold text-zinc-600 focus:outline-none focus:ring-1 focus:ring-blue-400 placeholder-zinc-300"
                        />
                        {serviceForm.specs.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveSpecField(idx)}
                            className="p-1.5 text-rose-500 hover:bg-rose-50 border border-transparent hover:border-rose-200 rounded-lg transition-all cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Save bottom actions inside modal */}
                <div className="pt-3 border-t border-zinc-100 flex justify-end gap-3.5">
                  <button
                    type="button"
                    onClick={() => setIsFormOpen(false)}
                    className="px-5 py-2.5 border border-zinc-200 bg-white hover:bg-zinc-50 rounded-xl text-xs font-bold text-zinc-500 transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={actionLoading}
                    className="flex items-center gap-1.5 px-6 py-2.5 bg-[#1E3A8A] hover:bg-[#11255e] text-white rounded-xl text-xs font-black transition-all cursor-pointer disabled:opacity-50"
                  >
                    {actionLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    <span>{editingServiceId ? 'Update Catalog' : 'Register Catalog'}</span>
                  </button>
                </div>

              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
