import { doc, setDoc } from 'firebase/firestore';
import { db } from './firebase';

export interface AdminCredentials {
  email: string;
  password?: string;
}

export const DEFAULT_ADMIN_EMAIL = 'info@balajitransportcompany.in';
export const DEFAULT_ADMIN_PASSWORD = 'w[h[hFoqdEHN';

// Retrieve cached admin credentials from localStorage with built-in default values
export function getCachedAdminCredentials(): AdminCredentials {
  try {
    const saved = localStorage.getItem('btc_admin_credentials');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed?.email) {
        return {
          email: parsed.email,
          password: parsed.password || DEFAULT_ADMIN_PASSWORD
        };
      }
    }
  } catch (e) {
    console.error('Failed to parse cached admin credentials:', e);
  }
  return {
    email: DEFAULT_ADMIN_EMAIL,
    password: DEFAULT_ADMIN_PASSWORD
  };
}

// Save admin credentials to cache and Firestore
export async function saveAdminCredentialsInDb(email: string, password?: string): Promise<void> {
  const payload: AdminCredentials = { 
    email: email.trim().toLowerCase(), 
    password: password || DEFAULT_ADMIN_PASSWORD 
  };
  
  // Update localStorage first for immediate local responsiveness
  try {
    localStorage.setItem('btc_admin_credentials', JSON.stringify(payload));
  } catch (e) {
    console.error('Failed to write admin credentials to localStorage cache:', e);
  }

  // Update Firestore
  try {
    const docRef = doc(db, 'adminSettings', 'credentials');
    await setDoc(docRef, payload, { merge: true });
  } catch (e) {
    console.error('Failed to save admin credentials to Firestore:', e);
    throw e;
  }
}

// Verify if a given email is representing an administrator
export function isEmailAdmin(email: string | null | undefined): boolean {
  if (!email) return false;
  const emailNorm = email.toLowerCase().trim();
  const cached = getCachedAdminCredentials();
  return (
    emailNorm === cached.email.toLowerCase().trim() ||
    emailNorm === 'sanskrityjaiswal0808@gmail.com' ||
    emailNorm === 'admin@balajitransportcompany.in' ||
    emailNorm === DEFAULT_ADMIN_EMAIL
  );
}
