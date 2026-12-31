export type UserRole = 'customer' | 'admin' | 'tailor';
export type Language = 'en' | 'ta';

export interface UserProfile {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  role: UserRole;
  specialty?: string;
  loyalty_points: number;
  referral_code: string;
}

export interface Category {
  id: string;
  name: string;
  name_ta: string;
  slug: string;
  description: string;
  image_url: string;
}

export interface Fabric {
  id: string;
  name: string;
  material_type: 'Cotton' | 'Wool' | 'Silk' | 'Velvet' | 'Linen' | 'Brocade';
  color_name: string;
  color_hex: string;
  price_per_meter: number;
  stock_meters: number;
  is_active: boolean;
}

export interface Design {
  id: string;
  category_slug: string;
  category_name: string;
  title: string;
  description: string;
  occasion: 'Wedding' | 'Festive' | 'Formal' | 'Casual' | 'Party';
  base_price: number;
  fabric_name: string;
  color_name: string;
  color_hex: string;
  image_url: string;
  is_featured: boolean;
  rating: number;
  stitching_days: number;
}

export interface MeasurementProfile {
  id: string;
  customer_id: string;
  profile_name: string;
  relation: string;
  gender: 'Men' | 'Women' | 'Kids';
  chest: number;
  waist: number;
  hips: number;
  shoulder: number;
  sleeve_length: number;
  shirt_length: number;
  neck: number;
  trouser_length: number;
  inseam: number;
  notes?: string;
  verified_by_tailor: boolean;
  updated_at: string;
}

export interface Appointment {
  id: string;
  customer_id: string;
  customer_name: string;
  customer_phone: string;
  service_type: string;
  visit_type: 'shop_visit' | 'home_visit';
  appointment_date: string;
  time_slot: string;
  address?: string;
  status: 'pending' | 'approved' | 'rescheduled' | 'completed' | 'cancelled';
  notes?: string;
}

export interface CustomizationConfig {
  garment: 'Shirt' | 'Kurta' | '3-Piece Suit' | 'Bridal Blouse';
  fabricId: string;
  fabricName: string;
  colorName: string;
  colorHex: string;
  collarType: string;
  sleeveType: string;
  buttonStyle: string;
  fitting: 'Slim Fit' | 'Regular Fit' | 'Tailored Comfort';
  embroidery: boolean;
  embroideryStyle?: string;
  monogram?: string;
  urgentStitching: boolean;
  referenceImageUrl?: string;
}

export interface Order {
  id: string;
  order_number: string;
  customer_id: string;
  customer_name: string;
  customer_phone: string;
  tailor_id?: string;
  tailor_name?: string;
  measurement_id?: string;
  order_type: 'online' | 'walk_in';
  service_title: string;
  customization?: CustomizationConfig;
  reference_image_url?: string;
  is_urgent: boolean;
  subtotal: number;
  discount_amount: number;
  urgent_fee: number;
  total_amount: number;
  advance_paid: number;
  balance_due: number;
  payment_status: 'unpaid' | 'advance_paid' | 'paid';
  payment_method: string;
  current_stage: number; // 1 to 8
  status: string;
  expected_delivery: string;
  created_at: string;
}

export interface MaterialRequest {
  id: string;
  tailor_name: string;
  order_number: string;
  fabric_name: string;
  meters_needed: number;
  status: 'pending' | 'approved' | 'issued';
  created_at: string;
}

export interface Coupon {
  id: string;
  code: string;
  title: string;
  discount_type: 'percent' | 'flat';
  discount_value: number;
  min_order: number;
  valid_until: string;
  is_active: boolean;
}

export interface Review {
  id: string;
  customer_name: string;
  service: string;
  rating: number;
  comment: string;
  created_at: string;
}
