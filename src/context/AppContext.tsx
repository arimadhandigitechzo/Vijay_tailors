import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_APPOINTMENTS,
  INITIAL_CATEGORIES,
  INITIAL_COUPONS,
  INITIAL_DESIGNS,
  INITIAL_FABRICS,
  INITIAL_MATERIAL_REQUESTS,
  INITIAL_MEASUREMENTS,
  INITIAL_ORDERS,
  INITIAL_REVIEWS,
  INITIAL_USERS,
  ORDER_STAGES,
} from '../data/mockData';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type {
  Appointment,
  Category,
  Coupon,
  Design,
  Fabric,
  Language,
  MaterialRequest,
  MeasurementProfile,
  Order,
  Review,
  UserProfile,
  UserRole,
} from '../types';

interface AppContextValue {
  currentUser: UserProfile;
  users: UserProfile[];
  addTailor: (t: { full_name: string; email: string; phone: string; specialty: string }) => void;
  switchDemoRole: (role: UserRole) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (en: string, ta: string) => string;
  isSupabaseReady: boolean;

  categories: Category[];
  designs: Design[];
  fabrics: Fabric[];
  measurements: MeasurementProfile[];
  appointments: Appointment[];
  orders: Order[];
  wishlist: string[];
  coupons: Coupon[];
  reviews: Review[];
  materialRequests: MaterialRequest[];

  toggleWishlist: (designId: string) => void;
  addMeasurement: (m: Omit<MeasurementProfile, 'id' | 'updated_at' | 'verified_by_tailor'>) => void;
  verifyMeasurement: (id: string) => void;
  bookAppointment: (a: Omit<Appointment, 'id' | 'status'>) => Appointment;
  updateAppointmentStatus: (id: string, status: Appointment['status']) => void;
  placeOrder: (o: Omit<Order, 'id' | 'order_number' | 'created_at' | 'current_stage' | 'status'>) => Order;
  updateOrderStage: (orderId: string, stage: number) => void;
  assignTailor: (orderId: string, tailorId: string) => void;
  recordBalancePayment: (orderId: string, method: string) => void;

  addDesign: (d: Omit<Design, 'id' | 'rating'>) => void;
  deleteDesign: (id: string) => void;
  addFabric: (f: Omit<Fabric, 'id' | 'is_active'>) => void;
  updateFabricStock: (id: string, delta: number) => void;
  addCoupon: (c: Omit<Coupon, 'id' | 'is_active'>) => void;
  createMaterialRequest: (req: Omit<MaterialRequest, 'id' | 'status' | 'created_at'>) => void;
  updateMaterialRequestStatus: (id: string, status: MaterialRequest['status']) => void;
  addReview: (r: Omit<Review, 'id' | 'created_at'>) => void;

  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

function loadState<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(`vt_${key}`);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<UserProfile[]>(() => loadState('users', INITIAL_USERS));
  const [currentUser, setCurrentUser] = useState<UserProfile>(() =>
    loadState<UserProfile>('user', INITIAL_USERS[0])
  );
  const [language, setLanguage] = useState<Language>(() => loadState<Language>('lang', 'en'));
  const [categories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [designs, setDesigns] = useState<Design[]>(() => loadState('designs', INITIAL_DESIGNS));
  const [fabrics, setFabrics] = useState<Fabric[]>(() => loadState('fabrics', INITIAL_FABRICS));
  const [measurements, setMeasurements] = useState<MeasurementProfile[]>(() =>
    loadState('measurements', INITIAL_MEASUREMENTS)
  );
  const [appointments, setAppointments] = useState<Appointment[]>(() =>
    loadState('appointments', INITIAL_APPOINTMENTS)
  );
  const [orders, setOrders] = useState<Order[]>(() => loadState('orders', INITIAL_ORDERS));
  const [wishlist, setWishlist] = useState<string[]>(() => loadState('wishlist', ['des-1', 'des-2']));
  const [coupons, setCoupons] = useState<Coupon[]>(() => loadState('coupons', INITIAL_COUPONS));
  const [reviews, setReviews] = useState<Review[]>(() => loadState('reviews', INITIAL_REVIEWS));
  const [materialRequests, setMaterialRequests] = useState<MaterialRequest[]>(() =>
    loadState('material_requests', INITIAL_MATERIAL_REQUESTS)
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage((prev) => (prev === msg ? null : prev)), 3400);
  };

  useEffect(() => localStorage.setItem('vt_users', JSON.stringify(users)), [users]);
  useEffect(() => localStorage.setItem('vt_user', JSON.stringify(currentUser)), [currentUser]);
  useEffect(() => localStorage.setItem('vt_lang', JSON.stringify(language)), [language]);
  useEffect(() => localStorage.setItem('vt_designs', JSON.stringify(designs)), [designs]);
  useEffect(() => localStorage.setItem('vt_fabrics', JSON.stringify(fabrics)), [fabrics]);
  useEffect(() => localStorage.setItem('vt_measurements', JSON.stringify(measurements)), [measurements]);
  useEffect(() => localStorage.setItem('vt_appointments', JSON.stringify(appointments)), [appointments]);
  useEffect(() => localStorage.setItem('vt_orders', JSON.stringify(orders)), [orders]);
  useEffect(() => localStorage.setItem('vt_wishlist', JSON.stringify(wishlist)), [wishlist]);
  useEffect(() => localStorage.setItem('vt_coupons', JSON.stringify(coupons)), [coupons]);
  useEffect(() => localStorage.setItem('vt_reviews', JSON.stringify(reviews)), [reviews]);
  useEffect(() => localStorage.setItem('vt_material_requests', JSON.stringify(materialRequests)), [materialRequests]);

  // Optional Supabase sync on mount when configured
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;
    supabase
      .from('designs')
      .select('*')
      .then(({ data }) => {
        if (data && data.length > 0) {
          // Keep local demo richness if remote table is empty
          setDesigns((prev) => (data.length >= prev.length ? (data as unknown as Design[]) : prev));
        }
      });
  }, []);

  const addTailor = (tData: { full_name: string; email: string; phone: string; specialty: string }) => {
    const created: UserProfile = {
      id: `tailor-${Date.now()}`,
      full_name: tData.full_name,
      email: tData.email,
      phone: tData.phone,
      role: 'tailor',
      specialty: tData.specialty,
      loyalty_points: 0,
      referral_code: `STAFF-${tData.full_name.split(' ')[0].toUpperCase()}`,
    };
    setUsers((prev) => [...prev, created]);
    showToast(`Tailor "${tData.full_name}" added to staff!`);
  };

  const switchDemoRole = (role: UserRole) => {
    const match = users.find((u) => u.role === role) || users[0];
    setCurrentUser(match);
    showToast(`Switched to ${match.full_name} (${role.toUpperCase()})`);
  };

  const t = (en: string, ta: string) => (language === 'ta' ? ta : en);

  const toggleWishlist = (designId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(designId);
      showToast(exists ? 'Removed from your wishlist' : 'Saved to your wishlist');
      return exists ? prev.filter((id) => id !== designId) : [...prev, designId];
    });
  };

  const addMeasurement = (m: Omit<MeasurementProfile, 'id' | 'updated_at' | 'verified_by_tailor'>) => {
    const created: MeasurementProfile = {
      ...m,
      id: `meas-${Date.now()}`,
      verified_by_tailor: false,
      updated_at: new Date().toISOString().slice(0, 10),
    };
    setMeasurements((prev) => [created, ...prev]);
    if (supabase) {
      supabase.from('measurements').insert([created]).then(() => {});
    }
    showToast(`Measurement profile "${m.profile_name}" saved!`);
  };

  const verifyMeasurement = (id: string) => {
    setMeasurements((prev) =>
      prev.map((m) => (m.id === id ? { ...m, verified_by_tailor: true, updated_at: new Date().toISOString().slice(0, 10) } : m))
    );
    showToast('Measurement profile verified by tailor');
  };

  const bookAppointment = (a: Omit<Appointment, 'id' | 'status'>): Appointment => {
    const created: Appointment = {
      ...a,
      id: `apt-${Date.now()}`,
      status: 'pending',
    };
    setAppointments((prev) => [created, ...prev]);
    if (supabase) {
      supabase.from('appointments').insert([created]).then(() => {});
    }
    showToast('Appointment booked! Confirmation sent.');
    return created;
  };

  const updateAppointmentStatus = (id: string, status: Appointment['status']) => {
    setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
    showToast(`Appointment marked as ${status}`);
  };

  const placeOrder = (
    o: Omit<Order, 'id' | 'order_number' | 'created_at' | 'current_stage' | 'status'>
  ): Order => {
    const num = 1027 + orders.length;
    const created: Order = {
      ...o,
      id: `ord-${Date.now()}`,
      order_number: `VT${num}`,
      current_stage: 1,
      status: ORDER_STAGES[0].label,
      created_at: new Date().toISOString().slice(0, 10),
    };
    setOrders((prev) => [created, ...prev]);
    if (supabase) {
      supabase.from('orders').insert([created]).then(() => {});
    }
    showToast(`Order #${created.order_number} confirmed!`);
    return created;
  };

  const updateOrderStage = (orderId: string, stage: number) => {
    const stageObj = ORDER_STAGES.find((s) => s.stage === stage) || ORDER_STAGES[0];
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId ? { ...o, current_stage: stage, status: stageObj.label } : o
      )
    );
    showToast(`Order updated to: ${stageObj.label}`);
  };

  const assignTailor = (orderId: string, tailorId: string) => {
    const tailor = users.find((u) => u.id === tailorId);
    if (!tailor) return;
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId ? { ...o, tailor_id: tailor.id, tailor_name: tailor.full_name } : o
      )
    );
    showToast(`Assigned to ${tailor.full_name}`);
  };

  const recordBalancePayment = (orderId: string, method: string) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              advance_paid: o.total_amount,
              balance_due: 0,
              payment_status: 'paid',
              payment_method: method,
            }
          : o
      )
    );
    showToast('Balance payment recorded. Invoice settled!');
  };

  const addDesign = (d: Omit<Design, 'id' | 'rating'>) => {
    const created: Design = { ...d, id: `des-${Date.now()}`, rating: 5.0 };
    setDesigns((prev) => [created, ...prev]);
    showToast(`Added "${d.title}" to catalogue`);
  };

  const deleteDesign = (id: string) => {
    setDesigns((prev) => prev.filter((d) => d.id !== id));
    showToast('Design removed from catalogue');
  };

  const addFabric = (f: Omit<Fabric, 'id' | 'is_active'>) => {
    const created: Fabric = { ...f, id: `fab-${Date.now()}`, is_active: true };
    setFabrics((prev) => [created, ...prev]);
    showToast(`Fabric "${f.name}" added`);
  };

  const updateFabricStock = (id: string, delta: number) => {
    setFabrics((prev) =>
      prev.map((f) => (f.id === id ? { ...f, stock_meters: Math.max(0, f.stock_meters + delta) } : f))
    );
    showToast('Fabric stock updated');
  };

  const addCoupon = (c: Omit<Coupon, 'id' | 'is_active'>) => {
    const created: Coupon = { ...c, id: `cp-${Date.now()}`, is_active: true };
    setCoupons((prev) => [created, ...prev]);
    showToast(`Offer code ${c.code} created`);
  };

  const createMaterialRequest = (req: Omit<MaterialRequest, 'id' | 'status' | 'created_at'>) => {
    const created: MaterialRequest = {
      ...req,
      id: `mr-${Date.now()}`,
      status: 'pending',
      created_at: new Date().toISOString().slice(0, 10),
    };
    setMaterialRequests((prev) => [created, ...prev]);
    showToast('Material request submitted to Admin');
  };

  const updateMaterialRequestStatus = (id: string, status: MaterialRequest['status']) => {
    setMaterialRequests((prev) => prev.map((m) => (m.id === id ? { ...m, status } : m)));
    showToast(`Material request ${status}`);
  };

  const addReview = (r: Omit<Review, 'id' | 'created_at'>) => {
    const created: Review = { ...r, id: `rev-${Date.now()}`, created_at: new Date().toISOString().slice(0, 10) };
    setReviews((prev) => [created, ...prev]);
    showToast('Thank you for your review!');
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        users,
        addTailor,
        switchDemoRole,
        language,
        setLanguage,
        t,
        isSupabaseReady: isSupabaseConfigured,
        categories,
        designs,
        fabrics,
        measurements,
        appointments,
        orders,
        wishlist,
        coupons,
        reviews,
        materialRequests,
        toggleWishlist,
        addMeasurement,
        verifyMeasurement,
        bookAppointment,
        updateAppointmentStatus,
        placeOrder,
        updateOrderStage,
        assignTailor,
        recordBalancePayment,
        addDesign,
        deleteDesign,
        addFabric,
        updateFabricStock,
        addCoupon,
        createMaterialRequest,
        updateMaterialRequestStatus,
        addReview,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
