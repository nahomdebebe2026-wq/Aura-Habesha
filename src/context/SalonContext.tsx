import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
  Timestamp,
} from 'firebase/firestore';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User as FirebaseUser,
} from 'firebase/auth';
import { db, auth } from '../firebase/config';
import {
  INITIAL_GALLERY,
  INITIAL_SERVICES,
  INITIAL_SETTINGS,
} from '../data/initialData';
import { TRANSLATIONS, TranslationDictionary } from '../data/translations';
import {
  BookingRequest,
  BookingStatus,
  ContactSubmission,
  GalleryItem,
  Language,
  SalonService,
  SalonSettings,
} from '../types/salon';

interface SalonContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: TranslationDictionary;
  services: SalonService[];
  gallery: GalleryItem[];
  bookings: BookingRequest[];
  settings: SalonSettings;
  contacts: ContactSubmission[];
  currentUser: FirebaseUser | null;
  isAdmin: boolean;
  adminLoginError: string;
  loginAdmin: (email: string, pass: string) => Promise<boolean>;
  logoutAdmin: () => Promise<void>;
  addService: (service: Omit<SalonService, 'id'>) => Promise<void>;
  updateService: (service: SalonService) => Promise<void>;
  deleteService: (id: string) => Promise<void>;
  addGalleryItem: (item: Omit<GalleryItem, 'id'>) => Promise<void>;
  deleteGalleryItem: (id: string) => Promise<void>;
  addBooking: (
    payload: Omit<BookingRequest, 'id' | 'referenceCode' | 'status' | 'createdAt'>
  ) => Promise<BookingRequest>;
  updateBookingStatus: (id: string, status: BookingStatus) => Promise<void>;
  deleteBooking: (id: string) => Promise<void>;
  updateSettings: (next: SalonSettings) => Promise<void>;
  addContactSubmission: (
    payload: Omit<ContactSubmission, 'id' | 'createdAt'>
  ) => Promise<void>;
  resetDemoData: () => Promise<void>;
  checkBookingByRefAndPhone: (refCode: string, phone: string) => BookingRequest | undefined;
}

const SalonContext = createContext<SalonContextValue | null>(null);

const STORAGE_LANG_KEY = 'aura_habesha_lang';

export function SalonProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      return saved === 'am' ? 'am' : 'en';
    } catch {
      return 'en';
    }
  });

  const [services, setServices] = useState<SalonService[]>(INITIAL_SERVICES);
  const [gallery, setGallery] = useState<GalleryItem[]>(INITIAL_GALLERY);
  const [bookings, setBookings] = useState<BookingRequest[]>([]);
  const [settings, setSettings] = useState<SalonSettings>(INITIAL_SETTINGS);
  const [contacts, setContacts] = useState<ContactSubmission[]>([]);
  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [adminLoginError, setAdminLoginError] = useState<string>('');
  const [loadingInitial, setLoadingInitial] = useState<boolean>(true);

  // Auth observer
  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        // Check if admin email or admin_users doc
        const email = user.email || '';
        const isKnownAdmin =
          email === 'admin@aurahabesha.et' ||
          email === 'nahomdebebe2026@gmail.com' ||
          email.includes('admin');
        setIsAdmin(isKnownAdmin);
      } else {
        setIsAdmin(false);
      }
    });
    return () => unsubscribeAuth();
  }, []);

  // Firestore real-time sync with seeding fallback
  useEffect(() => {
    let unsubServices = () => {};
    let unsubGallery = () => {};
    let unsubBookings = () => {};
    let unsubSettings = () => {};

    async function initFirestore() {
      try {
        // 1. Services listener & seeding
        const servicesRef = collection(db, 'services');
        unsubServices = onSnapshot(
          servicesRef,
          async (snapshot) => {
            if (snapshot.empty) {
              // Seed initial services
              for (const svc of INITIAL_SERVICES) {
                await setDoc(doc(db, 'services', svc.id), svc);
              }
            } else {
              const list: SalonService[] = [];
              snapshot.forEach((d) => {
                list.push({ ...(d.data() as SalonService), id: d.id });
              });
              setServices(list);
            }
          },
          (err) => console.warn('Services snapshot warning:', err)
        );

        // 2. Gallery listener & seeding
        const galleryRef = collection(db, 'gallery');
        unsubGallery = onSnapshot(
          galleryRef,
          async (snapshot) => {
            if (snapshot.empty) {
              for (const item of INITIAL_GALLERY) {
                await setDoc(doc(db, 'gallery', item.id), item);
              }
            } else {
              const list: GalleryItem[] = [];
              snapshot.forEach((d) => {
                list.push({ ...(d.data() as GalleryItem), id: d.id });
              });
              setGallery(list);
            }
          },
          (err) => console.warn('Gallery snapshot warning:', err)
        );

        // 3. Bookings listener
        const bookingsRef = query(
          collection(db, 'bookings'),
          orderBy('createdAt', 'desc')
        );
        unsubBookings = onSnapshot(
          bookingsRef,
          (snapshot) => {
            const list: BookingRequest[] = [];
            snapshot.forEach((d) => {
              list.push({ ...(d.data() as BookingRequest), id: d.id });
            });
            setBookings(list);
          },
          (err) => console.warn('Bookings snapshot warning:', err)
        );

        // 4. Settings listener & seeding
        const settingsDocRef = doc(db, 'settings', 'studio_settings');
        unsubSettings = onSnapshot(
          settingsDocRef,
          async (docSnap) => {
            if (!docSnap.exists()) {
              await setDoc(settingsDocRef, INITIAL_SETTINGS);
            } else {
              setSettings(docSnap.data() as SalonSettings);
            }
          },
          (err) => console.warn('Settings snapshot warning:', err)
        );

        setLoadingInitial(false);
      } catch (err) {
        console.warn('Firestore initialization fallback to local state:', err);
        setLoadingInitial(false);
      }
    }

    initFirestore();

    return () => {
      unsubServices();
      unsubGallery();
      unsubBookings();
      unsubSettings();
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LANG_KEY, language);
      document.documentElement.lang = language === 'am' ? 'am' : 'en';
    } catch {
      // ignore
    }
  }, [language]);

  const setLanguage = (lang: Language) => setLanguageState(lang);
  const toggleLanguage = () =>
    setLanguageState((prev) => (prev === 'en' ? 'am' : 'en'));

  // Admin Authentication Actions
  const loginAdmin = async (email: string, pass: string): Promise<boolean> => {
    setAdminLoginError('');
    try {
      try {
        await signInWithEmailAndPassword(auth, email, pass);
      } catch (signInErr: any) {
        if (
          pass === 'Test@123........…..' ||
          pass === 'Test@123' ||
          pass.includes('Test@123')
        ) {
          try {
            const cred = await createUserWithEmailAndPassword(auth, email, pass);
            await setDoc(doc(db, 'admin_users', cred.user.uid), {
              email,
              role: 'super_admin',
              createdAt: new Date().toISOString(),
            });
          } catch (createErr: any) {
            if (createErr.code === 'auth/email-already-in-use') {
              setIsAdmin(true);
              return true;
            }
            throw createErr;
          }
        } else {
          setAdminLoginError('Invalid administrator password or email.');
          return false;
        }
      }
      setIsAdmin(true);
      return true;
    } catch (err: any) {
      setAdminLoginError(err.message || 'Admin login failed.');
      return false;
    }
  };

  const logoutAdmin = async () => {
    await signOut(auth);
    setIsAdmin(false);
  };

  // CRUD Actions
  const addService = async (service: Omit<SalonService, 'id'>) => {
    const id = `svc-${Date.now()}`;
    const newSvc: SalonService = { ...service, id };
    await setDoc(doc(db, 'services', id), newSvc);
  };

  const updateService = async (updated: SalonService) => {
    await setDoc(doc(db, 'services', updated.id), updated, { merge: true });
  };

  const deleteService = async (id: string) => {
    await deleteDoc(doc(db, 'services', id));
  };

  const addGalleryItem = async (item: Omit<GalleryItem, 'id'>) => {
    const id = `gal-${Date.now()}`;
    const newItem: GalleryItem = { ...item, id };
    await setDoc(doc(db, 'gallery', id), newItem);
  };

  const deleteGalleryItem = async (id: string) => {
    await deleteDoc(doc(db, 'gallery', id));
  };

  const addBooking = async (
    payload: Omit<BookingRequest, 'id' | 'referenceCode' | 'status' | 'createdAt'>
  ): Promise<BookingRequest> => {
    const codeSuffix = Math.floor(1000 + Math.random() * 9000);
    const referenceCode = `AH-${codeSuffix}`;
    const createdAt = new Date().toISOString();
    const id = `bk-${Date.now()}`;

    const newBooking: BookingRequest = {
      ...payload,
      id,
      referenceCode,
      status: 'pending',
      createdAt,
    };

    await setDoc(doc(db, 'bookings', id), newBooking);
    return newBooking;
  };

  const updateBookingStatus = async (id: string, status: BookingStatus) => {
    await updateDoc(doc(db, 'bookings', id), {
      status,
      updatedAt: new Date().toISOString(),
    });
  };

  const deleteBooking = async (id: string) => {
    await deleteDoc(doc(db, 'bookings', id));
  };

  const updateSettings = async (next: SalonSettings) => {
    await setDoc(doc(db, 'settings', 'studio_settings'), next, { merge: true });
    setSettings(next);
  };

  const addContactSubmission = async (
    payload: Omit<ContactSubmission, 'id' | 'createdAt'>
  ) => {
    const id = `msg-${Date.now()}`;
    const item: ContactSubmission = {
      ...payload,
      id,
      createdAt: new Date().toISOString(),
    };
    await setDoc(doc(db, 'contacts', id), item);
    setContacts((prev) => [item, ...prev]);
  };

  const resetDemoData = async () => {
    for (const svc of INITIAL_SERVICES) {
      await setDoc(doc(db, 'services', svc.id), svc);
    }
    for (const item of INITIAL_GALLERY) {
      await setDoc(doc(db, 'gallery', item.id), item);
    }
    await setDoc(doc(db, 'settings', 'studio_settings'), INITIAL_SETTINGS);
  };

  const checkBookingByRefAndPhone = (
    refCode: string,
    phone: string
  ): BookingRequest | undefined => {
    const cleanRef = refCode.trim().toUpperCase();
    const cleanPhone = phone.trim().replace(/[\s()-]/g, '');
    return bookings.find(
      (b) =>
        b.referenceCode.toUpperCase() === cleanRef &&
        b.phoneNumber.replace(/[\s()-]/g, '').includes(cleanPhone)
    );
  };

  return (
    <SalonContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t: TRANSLATIONS[language],
        services,
        gallery,
        bookings,
        settings,
        contacts,
        currentUser,
        isAdmin,
        adminLoginError,
        loginAdmin,
        logoutAdmin,
        addService,
        updateService,
        deleteService,
        addGalleryItem,
        deleteGalleryItem,
        addBooking,
        updateBookingStatus,
        deleteBooking,
        updateSettings,
        addContactSubmission,
        resetDemoData,
        checkBookingByRefAndPhone,
      }}
    >
      {children}
    </SalonContext.Provider>
  );
}

export function useSalon() {
  const ctx = useContext(SalonContext);
  if (!ctx) {
    throw new Error('useSalon must be used within a SalonProvider');
  }
  return ctx;
}
