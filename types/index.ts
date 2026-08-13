export type PropertyStatus =
  | 'SUBMITTED'
  | 'INSPECTION_SCHEDULED'
  | 'INSPECTION_COMPLETED'
  | 'DOCUMENTS_COLLECTED'
  | 'LAWYER_ASSIGNED'
  | 'UNDER_VERIFICATION'
  | 'APPROVED'
  | 'REJECTED'
  | 'HOLD'
  | 'PUBLISHED'
  | 'SOLD';

export type PropertyType =
  | 'Villa'
  | 'Apartment'
  | 'Plot / Land'
  | 'Commercial'
  | 'Gated Community Villa';

export type FurnishingStatus = 'Fully Furnished' | 'Semi-Furnished' | 'Unfurnished';

export type FacingDirection =
  | 'East'
  | 'West'
  | 'North'
  | 'South'
  | 'North-East'
  | 'North-West'
  | 'South-East'
  | 'South-West';

export interface PropertyLocation {
  address: string;
  locality: string;
  city: string;
  state: string;
  pincode: string;
  landmark?: string;
  coordinates?: { lat: number; lng: number };
}

export interface LegalDocument {
  id: string;
  title: string;
  type: 'Sale Deed' | 'EC' | 'Tax Receipt' | 'Layout Approval' | 'Building Approval' | 'RERA Certificate' | 'Identity Proof' | 'Mutation Record' | 'Other';
  fileUrl: string;
  uploadDate: string;
  status: 'Verified' | 'Pending Review' | 'Flagged' | 'Action Required';
  notes?: string;
}

export interface LegalChecklist {
  ownershipVerified: boolean;
  clearTitle: boolean;
  encumbranceFree: boolean;
  taxPaidUpToDate: boolean;
  govtApprovalsValid: boolean;
  reraCompliant: boolean;
  noLitigationFound: boolean;
}

export interface LegalVerificationRecord {
  id: string;
  propertyId: string;
  lawyerId: string;
  lawyerName: string;
  assignedDate: string;
  completedDate?: string;
  status: 'UNDER_VERIFICATION' | 'APPROVED' | 'REJECTED' | 'HOLD' | 'ADDITIONAL_DOCS_REQUESTED';
  checklist: LegalChecklist;
  privateNotes: string; // Only visible to Lawyer & Admin
  publicSummary: string; // Public-facing verification badge text
  documents: LegalDocument[];
  requestedDocuments?: string[];
}

export interface InspectionChecklist {
  photosUploaded: boolean;
  videoCaptured: boolean;
  gpsTagged: boolean;
  measurementsVerified: boolean;
  ownerInterviewCompleted: boolean;
  documentsCollected: boolean;
  utilitiesChecked: boolean;
  amenitiesVerified: boolean;
  landmarkConfirmed: boolean;
}

export interface InspectionRecord {
  id: string;
  propertyId: string;
  inspectorName: string;
  scheduledDate: string;
  completedDate?: string;
  status: 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  checklist: InspectionChecklist;
  notes: string;
  mediaUrls: string[];
}

export interface Property {
  id: string;
  title: string;
  slug: string;
  description: string;
  type: PropertyType;
  price: number; // in INR
  displayPrice: string;
  status: PropertyStatus;
  verified: boolean;
  verificationDate?: string;
  featured: boolean;
  droneTourUrl?: string;
  
  // Specifications
  areaSqFt: number;
  bedrooms?: number;
  bathrooms?: number;
  balconies?: number;
  floors?: number;
  parkingSpaces?: number;
  facing?: FacingDirection;
  furnishing?: FurnishingStatus;
  ageYears?: number;
  readyToMove: boolean;

  // Location
  location: PropertyLocation;

  // Media
  images: string[];
  videoUrl?: string;
  floorPlanUrl?: string;

  // Features & Amenities
  amenities: string[];
  nearbyPlaces: { name: string; distance: string }[];

  // Assignments & Ownership
  ownerName: string;
  ownerPhone: string;
  ownerEmail?: string;
  assignedBrokerId?: string;
  assignedBrokerName?: string;
  assignedLawyerId?: string;
  assignedLawyerName?: string;

  // Workflow dates
  submittedAt: string;
  publishedAt?: string;
  soldAt?: string;

  viewsCount: number;
  enquiriesCount: number;
}

export interface Broker {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  agencyName?: string;
  licenseNumber: string;
  activePropertiesCount: number;
  dealsClosedCount: number;
  totalCommissionEarned: number;
  rating: number;
  status: 'Active' | 'Inactive';
}

export interface Lawyer {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  firmName: string;
  barCouncilNumber: string;
  assignedCasesCount: number;
  completedVerificationsCount: number;
  avgVerificationDays: number;
  status: 'Active' | 'Unavailable';
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  savedProperties: string[]; // Property IDs
  registeredAt: string;
}

export type LeadStatus =
  | 'NEW'
  | 'ACCEPTED'
  | 'CONTACTED'
  | 'SITE_VISIT_SCHEDULED'
  | 'SITE_VISIT_COMPLETED'
  | 'INTERESTED'
  | 'NEGOTIATION'
  | 'AGREEMENT'
  | 'DEAL_CLOSED'
  | 'DEAL_LOST';

export interface Lead {
  id: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  propertyId: string;
  propertyTitle: string;
  propertyPrice: string;
  brokerId?: string;
  brokerName?: string;
  status: LeadStatus;
  budget: string;
  preferredVisitDate?: string;
  preferredTime?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export type SiteVisitStatus = 'Upcoming' | 'Completed' | 'Cancelled' | 'Rescheduled';

export interface SiteVisit {
  id: string;
  leadId: string;
  propertyId: string;
  propertyTitle: string;
  customerName: string;
  customerPhone: string;
  brokerId: string;
  brokerName: string;
  scheduledDate: string;
  scheduledTime: string;
  meetingPoint: string;
  status: SiteVisitStatus;
  notes?: string;
  feedback?: string;
}

export interface SaleRecord {
  id: string;
  propertyId: string;
  propertyTitle: string;
  customerName: string;
  customerPhone: string;
  brokerId: string;
  brokerName: string;
  finalSalePrice: number;
  displayPrice: string;
  saleDate: string;
  status: 'Pending Admin Confirmation' | 'Confirmed' | 'Cancelled';
}

export interface CommissionRecord {
  id: string;
  saleId: string;
  propertyId: string;
  propertyTitle: string;
  brokerId: string;
  brokerName: string;
  salePrice: number;
  companyCommissionPct: number;
  companyCommissionAmount: number;
  brokerCommissionPct: number;
  brokerCommissionAmount: number;
  paymentStatus: 'Pending' | 'Approved' | 'Paid';
  payoutDate?: string;
}

export interface NotificationItem {
  id: string;
  targetRole: 'ADMIN' | 'BROKER' | 'LAWYER' | 'CUSTOMER';
  targetUserId?: string;
  title: string;
  message: string;
  type: 'INFO' | 'SUCCESS' | 'WARNING' | 'ACTION';
  read: boolean;
  createdAt: string;
  linkUrl?: string;
}

export interface ActivityLogItem {
  id: string;
  propertyId?: string;
  actorName: string;
  actorRole: 'Admin' | 'Lawyer' | 'Broker' | 'Customer';
  action: string;
  description: string;
  timestamp: string;
}
