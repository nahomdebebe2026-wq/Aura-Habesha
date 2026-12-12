export type Language = 'en' | 'am';

export type ServiceCategory = 'haircuts' | 'beard' | 'facial' | 'grooming';

export interface SalonService {
  id: string;
  category: ServiceCategory;
  nameEn: string;
  nameAm: string;
  descriptionEn: string;
  descriptionAm: string;
  priceEtb: number;
  durationMin: number;
  featured: boolean;
  imageUrl: string;
}

export type GalleryCategory =
  | 'Modern Fades'
  | 'Classic Cuts'
  | 'Beard Styles'
  | 'Afro Hairstyles'
  | 'Professional Looks'
  | 'Trending Hairstyles';

export interface GalleryItem {
  id: string;
  titleEn: string;
  titleAm: string;
  category: GalleryCategory;
  captionEn: string;
  captionAm: string;
  imageUrl: string;
  imageFocus?: string;
  aspectClass?: 'tall' | 'wide' | 'square';
}

export type BookingStatus =
  | 'pending'
  | 'approved'
  | 'declined'
  | 'cancelled'
  | 'completed'
  | 'confirmed';

export interface BookingRequest {
  id: string;
  referenceCode: string;
  serviceId: string;
  serviceNameEn: string;
  serviceNameAm: string;
  priceEtb: number;
  date: string;
  timeSlot: string;
  customerName: string;
  phoneNumber: string;
  email?: string;
  specialRequests: string;
  status: BookingStatus;
  createdAt: string;
}

export interface OpeningHourRow {
  id: string;
  daysEn: string;
  daysAm: string;
  hoursEn: string;
  hoursAm: string;
}

export interface SalonSettings {
  businessName: string;
  amharicName: string;
  locationEn: string;
  locationAm: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  openingHours: OpeningHourRow[];
  developerGithub: string;
  developerEmail: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  createdAt: string;
}

export interface SampleTestimonial {
  id: string;
  sampleLabelEn: string;
  sampleLabelAm: string;
  clientLabelEn: string;
  clientLabelAm: string;
  serviceEn: string;
  serviceAm: string;
  quoteEn: string;
  quoteAm: string;
}
