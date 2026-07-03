import { 
  collection, 
  doc, 
  getDocs, 
  setDoc, 
  addDoc,
  deleteDoc, 
  updateDoc, 
  query, 
  orderBy,
  Timestamp,
  onSnapshot,
  where
} from 'firebase/firestore';
import { db, auth } from './firebase';
import { DEFAULT_SERVICES as STATIC_DEFAULTS } from '../data/defaultServicesStatic';

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  description: string;
  specs: { label: string; value: string }[];
  highlight: string;
  imageUrl: string;
  createdAt?: any;
}

export interface InquiryItem {
  id?: string;
  name: string;
  phone: string;
  fromCity: string;
  toCity: string;
  message: string;
  createdAt?: any;
  submittedAt?: any;
  status: 'Pending' | 'Contacted' | 'Dispatched' | 'Completed';
  source: 'quote_page' | 'services_page';
  bookingId?: string; // e.g. BTC-GTS-4859
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  }
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth?.currentUser?.uid || null,
      email: auth?.currentUser?.email || null,
      emailVerified: auth?.currentUser?.emailVerified || null,
      isAnonymous: auth?.currentUser?.isAnonymous || null,
      tenantId: auth?.currentUser?.tenantId || null,
      providerInfo: auth?.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error('[BTC Firestore Diagnostic Log] Detail:', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

const LOCAL_INQUIRY_KEY = 'btc_backup_inquiries';

// Fallback services list if cloud Firestore database rules blocks access
const DEFAULT_SERVICES: ServiceItem[] = STATIC_DEFAULTS;

function getLocalInquiries(): InquiryItem[] {
  try {
    const data = window.localStorage.getItem(LOCAL_INQUIRY_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
}

function saveLocalInquiries(inquiries: InquiryItem[]): void {
  try {
    window.localStorage.setItem(LOCAL_INQUIRY_KEY, JSON.stringify(inquiries));
  } catch (e) {
    console.error('Failed to write local inquiries backup:', e);
  }
}

// Fetch all services from Firestore
export async function getFirestoreServices(): Promise<ServiceItem[]> {
  try {
    const servicesCol = collection(db, 'services');
    const q = query(servicesCol, orderBy('title', 'asc'));
    const querySnapshot = await getDocs(q);
    
    const items: ServiceItem[] = [];
    querySnapshot.forEach((docSnap) => {
      items.push({ id: docSnap.id, ...docSnap.data() } as ServiceItem);
    });

    if (items.length === 0) {
      return DEFAULT_SERVICES;
    }
    return items;
  } catch (error) {
    console.warn('Error/Permissions issue fetching services from Firestore, utilizing fallback static defaults:', error);
    return DEFAULT_SERVICES;
  }
}

// Add or update a service
export async function saveFirestoreService(service: ServiceItem): Promise<void> {
  try {
    const serviceRef = doc(db, 'services', service.id);
    await setDoc(serviceRef, {
      title: service.title,
      subtitle: service.subtitle,
      tag: service.tag,
      description: service.description,
      specs: service.specs || [],
      highlight: service.highlight || '',
      imageUrl: service.imageUrl || '',
      updatedAt: Timestamp.now()
    }, { merge: true });
  } catch (error) {
    console.warn('Firestore write failed for service:', error);
  }
}

// Delete a service
export async function deleteFirestoreService(id: string): Promise<void> {
  try {
    const serviceRef = doc(db, 'services', id);
    await deleteDoc(serviceRef);
  } catch (error) {
    console.warn('Firestore delete failed for service:', error);
  }
}

// Seed the default static services into the user's Firestore DB
export async function seedDefaultServices(services: ServiceItem[]): Promise<void> {
  for (const s of services) {
    try {
      const serviceRef = doc(db, 'services', s.id);
      await setDoc(serviceRef, {
        title: s.title,
        subtitle: s.subtitle,
        tag: s.tag,
        description: s.description,
        specs: s.specs,
        highlight: s.highlight,
        imageUrl: s.imageUrl,
        createdAt: Timestamp.now()
      }, { merge: true });
    } catch (e) {
      console.warn('Seeding failed for item:', s.id, e);
    }
  }
}

// Log inquiry/lead to Firestore
export async function saveInquiry(inquiry: Omit<InquiryItem, 'createdAt' | 'status' | 'submittedAt'>): Promise<string> {
  const generatedBookingId = inquiry.bookingId || 'BTC-GTS-' + Math.floor(1000 + Math.random() * 9000);
  
  const localItem: InquiryItem = {
    id: generatedBookingId,
    name: inquiry.name,
    phone: inquiry.phone,
    fromCity: inquiry.fromCity,
    toCity: inquiry.toCity,
    message: inquiry.message || '',
    status: 'Pending',
    source: inquiry.source || 'quote_page',
    bookingId: generatedBookingId,
    submittedAt: new Date().toISOString(),
    createdAt: new Date().toISOString()
  };

  // 1. Always save to local storage backup first to guarantee resilience
  try {
    const locals = getLocalInquiries();
    locals.unshift(localItem);
    saveLocalInquiries(locals);
  } catch (e) {
    console.error('Failed to save to local backup:', e);
  }

  // 2. Then attempt to push to Firestore
  try {
    const leadsCol = collection(db, 'leads');
    await addDoc(leadsCol, {
      name: inquiry.name,
      phone: inquiry.phone,
      fromCity: inquiry.fromCity,
      toCity: inquiry.toCity,
      message: inquiry.message || '',
      status: 'Pending',
      source: inquiry.source || 'quote_page',
      bookingId: generatedBookingId,
      submittedAt: Timestamp.now()
    });
  } catch (error) {
    console.warn('[BTC Diagnostics] Firestore save failed, local storage backup successfully updated.', error);
    // Silent recovery so the user gets a successful dispatch ID and isn't blocked by network/permission errors
  }
  return generatedBookingId;
}

// Fetch all leads from Firestore
export async function getInquiries(): Promise<InquiryItem[]> {
  if (!auth?.currentUser) {
    return getLocalInquiries();
  }
  try {
    const leadsCol = collection(db, 'leads');
    const q = query(leadsCol, orderBy('submittedAt', 'desc'));
    const querySnapshot = await getDocs(q);
    
    const items: InquiryItem[] = [];
    querySnapshot.forEach((docSnap) => {
      const data = docSnap.data();
      const subTime = data.submittedAt ? data.submittedAt.toDate().toISOString() : new Date().toISOString();
      items.push({
        id: docSnap.id,
        name: data.name || '',
        phone: data.phone || '',
        fromCity: data.fromCity || '',
        toCity: data.toCity || '',
        message: data.message || '',
        status: data.status || 'Pending',
        source: data.source || 'quote_page',
        bookingId: data.bookingId || '',
        submittedAt: subTime,
        createdAt: subTime
      });
    });
    // Synchronize local cache with the latest cloud entries
    saveLocalInquiries(items);
    return items;
  } catch (error) {
    console.warn('[BTC Diagnostics] Firestore getInquiries failed, loading offline local database fallback:', error);
    return getLocalInquiries();
  }
}

// Update the status of a specific booking lead in Firestore
export async function updateInquiryStatus(id: string, status: InquiryItem['status']): Promise<void> {
  // Update local storage backup
  try {
    const locals = getLocalInquiries();
    const idx = locals.findIndex(i => i.id === id || i.bookingId === id);
    if (idx > -1) {
      locals[idx].status = status;
      saveLocalInquiries(locals);
    }
  } catch (e) {
    console.error('Failed to update status in local backup:', e);
  }

  // If the ID looks like a booking ID, update by matched field query
  if (id.startsWith('BTC-')) {
    try {
      const leadsCol = collection(db, 'leads');
      const q = query(leadsCol, where('bookingId', '==', id));
      const querySnapshot = await getDocs(q);
      if (!querySnapshot.empty) {
        for (const docSnap of querySnapshot.docs) {
          await updateDoc(docSnap.ref, { status });
        }
      } else {
        console.warn('[BTC Diagnostics] Firestore updateInquiryStatus: Booking ID document not found:', id);
      }
    } catch (error) {
      console.warn('[BTC Diagnostics] Firestore updateInquiryStatus by bookingId failed:', error);
      throw error;
    }
    return;
  }

  // Update in Firestore directly by document ID
  try {
    const leadRef = doc(db, 'leads', id);
    await updateDoc(leadRef, { status });
  } catch (error) {
    // If update by document ID fails, attempt to find the document by bookingId
    try {
      const leadsCol = collection(db, 'leads');
      const q = query(leadsCol, where('bookingId', '==', id));
      const querySnapshot = await getDocs(q);
      if (!querySnapshot.empty) {
        for (const docSnap of querySnapshot.docs) {
          await updateDoc(docSnap.ref, { status });
        }
      } else {
        console.warn('[BTC Diagnostics] Firestore updateInquiryStatus: Booking ID document not found:', id);
        throw error;
      }
    } catch (innerError) {
      console.warn('[BTC Diagnostics] Firestore updateInquiryStatus fallback failed:', innerError);
      throw error;
    }
  }
}

// Delete a specific booking lead in Firestore & local storage
export async function deleteInquiry(id: string): Promise<void> {
  // Delete from local storage backup
  try {
    const locals = getLocalInquiries();
    const updated = locals.filter(i => i.id !== id && i.bookingId !== id);
    saveLocalInquiries(updated);
  } catch (e) {
    console.error('Failed to delete from local backup:', e);
  }

  // If the ID looks like a booking ID, delete by querying bookingId field first
  if (id.startsWith('BTC-')) {
    try {
      const leadsCol = collection(db, 'leads');
      const q = query(leadsCol, where('bookingId', '==', id));
      const querySnapshot = await getDocs(q);
      if (!querySnapshot.empty) {
        for (const docSnap of querySnapshot.docs) {
          await deleteDoc(docSnap.ref);
        }
      } else {
        console.warn('[BTC Diagnostics] Firestore deleteInquiry: Booking ID document not found:', id);
      }
    } catch (error) {
      console.warn('[BTC Diagnostics] Firestore deleteInquiry by bookingId failed:', error);
      throw error;
    }
    return;
  }

  // Otherwise, attempt to delete directly by the provided Firestore document ID
  try {
    const leadRef = doc(db, 'leads', id);
    await deleteDoc(leadRef);
  } catch (error) {
    // Fallback: if direct deletion fails, attempt to delete by matching bookingId just in case
    try {
      const leadsCol = collection(db, 'leads');
      const q = query(leadsCol, where('bookingId', '==', id));
      const querySnapshot = await getDocs(q);
      if (!querySnapshot.empty) {
        for (const docSnap of querySnapshot.docs) {
          await deleteDoc(docSnap.ref);
        }
      } else {
        throw error; // Rethrow the original direct deletion error
      }
    } catch (innerError) {
      console.error('[BTC Diagnostics] Firestore deleteInquiry fallback failed:', innerError);
      throw error; // Rethrow the original direct deletion error
    }
  }
}

// Subscribe to leads collection in real-time
export function subscribeToLeads(onUpdate: (leads: InquiryItem[]) => void, onError?: (err: any) => void): () => void {
  if (!auth?.currentUser) {
    onUpdate(getLocalInquiries());
    return () => {};
  }
  const leadsCol = collection(db, 'leads');
  const q = query(leadsCol, orderBy('submittedAt', 'desc'));
  
  try {
    return onSnapshot(q, (snapshot) => {
      const items: InquiryItem[] = [];
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        const subTime = data.submittedAt ? data.submittedAt.toDate().toISOString() : new Date().toISOString();
        items.push({
          id: docSnap.id,
          name: data.name || '',
          phone: data.phone || '',
          fromCity: data.fromCity || '',
          toCity: data.toCity || '',
          message: data.message || '',
          status: data.status || 'Pending',
          source: data.source || 'quote_page',
          bookingId: data.bookingId || '',
          submittedAt: subTime,
          createdAt: subTime
        });
      });
      // Synchronize local inquiries cache
      saveLocalInquiries(items);
      onUpdate(items);
    }, (error) => {
      console.warn('[BTC Diagnostics] Snapshot subscription failed for leads, falling back to local database entries:', error);
      
      // Serve client immediately from local backup to avoid blank screens
      onUpdate(getLocalInquiries());
      
      // If error is related to being offline or unavailable, skip raising it to higher-level handlers
      if (error && (error.code === 'unavailable' || error.message?.includes('unreachable') || error.message?.includes('offline'))) {
        console.info('[BTC Diagnostics] Firestore connection is temporarily offline. Operating gracefully on local IndexedDB and backup caches.');
        return;
      }
      
      // Translate the error to structured JSON for backend analysis and invoke onError callback
      try {
        handleFirestoreError(error, OperationType.LIST, 'leads');
      } catch (formattedError) {
        if (onError) {
          onError(formattedError);
        }
      }
    });
  } catch (error) {
    console.warn('[BTC Diagnostics] subscribeToLeads setup failed, falling back to local database entries:', error);
    onUpdate(getLocalInquiries());
    return () => {};
  }
}
