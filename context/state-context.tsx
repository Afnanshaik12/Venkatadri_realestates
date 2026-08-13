'use client';

import React, { createContext, useContext, useState } from 'react';
import {
  Property,
  LegalVerificationRecord,
  InspectionRecord,
  Lead,
  SiteVisit,
  SaleRecord,
  CommissionRecord,
  NotificationItem,
  ActivityLogItem,
  PropertyStatus,
  LeadStatus,
} from '@/types';
import {
  MOCK_PROPERTIES,
  MOCK_VERIFICATIONS,
  MOCK_INSPECTIONS,
  MOCK_LEADS,
  MOCK_SITE_VISITS,
  MOCK_SALES,
  MOCK_COMMISSIONS,
  MOCK_NOTIFICATIONS,
  MOCK_ACTIVITY_LOGS,
  MOCK_LAWYERS,
  MOCK_BROKERS,
} from '@/mock';

interface AppContextType {
  properties: Property[];
  verifications: LegalVerificationRecord[];
  inspections: InspectionRecord[];
  leads: Lead[];
  siteVisits: SiteVisit[];
  sales: SaleRecord[];
  commissions: CommissionRecord[];
  notifications: NotificationItem[];
  activityLogs: ActivityLogItem[];

  // Actions
  addProperty: (property: Property) => void;
  updatePropertyStatus: (propertyId: string, status: PropertyStatus) => void;
  assignLawyer: (propertyId: string, lawyerId: string) => void;
  assignBroker: (propertyId: string, brokerId: string) => void;
  approveVerification: (propertyId: string, privateNotes: string, publicSummary: string) => void;
  addLead: (lead: Lead) => void;
  updateLeadStatus: (leadId: string, status: LeadStatus) => void;
  addSiteVisit: (visit: SiteVisit) => void;
  updateSiteVisitStatus: (visitId: string, status: any) => void;
  closeDeal: (leadId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [properties, setProperties] = useState<Property[]>(MOCK_PROPERTIES);
  const [verifications, setVerifications] = useState<LegalVerificationRecord[]>(MOCK_VERIFICATIONS);
  const [inspections, setInspections] = useState<InspectionRecord[]>(MOCK_INSPECTIONS);
  const [leads, setLeads] = useState<Lead[]>(MOCK_LEADS);
  const [siteVisits, setSiteVisits] = useState<SiteVisit[]>(MOCK_SITE_VISITS);
  const [sales, setSales] = useState<SaleRecord[]>(MOCK_SALES);
  const [commissions, setCommissions] = useState<CommissionRecord[]>(MOCK_COMMISSIONS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(MOCK_NOTIFICATIONS);
  const [activityLogs, setActivityLogs] = useState<ActivityLogItem[]>(MOCK_ACTIVITY_LOGS);

  const addProperty = (newProperty: Property) => {
    setProperties((prev) => [newProperty, ...prev]);
    addNotification({
      id: `notif-${Date.now()}`,
      targetRole: 'ADMIN',
      title: 'New Property Submitted',
      message: `${newProperty.ownerName} submitted ${newProperty.title} for verification.`,
      type: 'ACTION',
      read: false,
      createdAt: new Date().toLocaleTimeString(),
      linkUrl: '/admin/property-requests',
    });
    addActivityLog({
      id: `act-${Date.now()}`,
      propertyId: newProperty.id,
      actorName: newProperty.ownerName,
      actorRole: 'Customer',
      action: 'Property Submission',
      description: `Submitted ${newProperty.title} for inspection audit.`,
      timestamp: new Date().toLocaleString(),
    });
  };

  const updatePropertyStatus = (propertyId: string, status: PropertyStatus) => {
    setProperties((prev) =>
      prev.map((p) => {
        if (p.id === propertyId) {
          const isVerified = status === 'PUBLISHED' || status === 'APPROVED' || p.verified;
          return {
            ...p,
            status,
            verified: isVerified,
            verificationDate: isVerified ? p.verificationDate || new Date().toISOString().split('T')[0] : p.verificationDate,
            publishedAt: status === 'PUBLISHED' ? new Date().toISOString().split('T')[0] : p.publishedAt,
            soldAt: status === 'SOLD' ? new Date().toISOString().split('T')[0] : p.soldAt,
          };
        }
        return p;
      })
    );

    addActivityLog({
      id: `act-${Date.now()}`,
      propertyId,
      actorName: 'Admin System',
      actorRole: 'Admin',
      action: 'Status Change',
      description: `Updated property status to ${status}`,
      timestamp: new Date().toLocaleString(),
    });
  };

  const assignLawyer = (propertyId: string, lawyerId: string) => {
    const lawyer = MOCK_LAWYERS.find((l) => l.id === lawyerId);
    setProperties((prev) =>
      prev.map((p) =>
        p.id === propertyId
          ? {
              ...p,
              assignedLawyerId: lawyerId,
              assignedLawyerName: lawyer?.name || 'Advocate',
              status: 'UNDER_VERIFICATION',
            }
          : p
      )
    );

    // Create or update verification record
    setVerifications((prev) => {
      const existing = prev.find((v) => v.propertyId === propertyId);
      if (existing) {
        return prev.map((v) =>
          v.propertyId === propertyId
            ? { ...v, lawyerId, lawyerName: lawyer?.name || 'Advocate', status: 'UNDER_VERIFICATION' }
            : v
        );
      }
      return [
        {
          id: `ver-${propertyId}`,
          propertyId,
          lawyerId,
          lawyerName: lawyer?.name || 'Advocate Suresh Varma',
          assignedDate: new Date().toISOString().split('T')[0],
          status: 'UNDER_VERIFICATION',
          checklist: {
            ownershipVerified: true,
            clearTitle: true,
            encumbranceFree: true,
            taxPaidUpToDate: true,
            govtApprovalsValid: true,
            reraCompliant: true,
            noLitigationFound: true,
          },
          privateNotes: 'Auditing 30-year EC and link deeds.',
          publicSummary: 'Legal verification in progress by panel advocate.',
          documents: [],
        },
        ...prev,
      ];
    });

    addNotification({
      id: `notif-${Date.now()}`,
      targetRole: 'LAWYER',
      targetUserId: lawyerId,
      title: 'New Case Assigned',
      message: `You have been assigned title verification for property ${propertyId.toUpperCase()}.`,
      type: 'ACTION',
      read: false,
      createdAt: new Date().toLocaleTimeString(),
      linkUrl: `/lawyer/verification/${propertyId}`,
    });
  };

  const assignBroker = (propertyId: string, brokerId: string) => {
    const broker = MOCK_BROKERS.find((b) => b.id === brokerId);
    setProperties((prev) =>
      prev.map((p) =>
        p.id === propertyId
          ? {
              ...p,
              assignedBrokerId: brokerId,
              assignedBrokerName: broker?.name || 'Broker Agent',
            }
          : p
      )
    );
  };

  const approveVerification = (propertyId: string, privateNotes: string, publicSummary: string) => {
    setVerifications((prev) =>
      prev.map((v) =>
        v.propertyId === propertyId
          ? {
              ...v,
              status: 'APPROVED',
              completedDate: new Date().toISOString().split('T')[0],
              privateNotes,
              publicSummary,
            }
          : v
      )
    );

    updatePropertyStatus(propertyId, 'APPROVED');

    addNotification({
      id: `notif-${Date.now()}`,
      targetRole: 'ADMIN',
      title: 'Legal Verification Approved!',
      message: `Advocate approved legal title for property ${propertyId.toUpperCase()}. Ready for publication.`,
      type: 'SUCCESS',
      read: false,
      createdAt: new Date().toLocaleTimeString(),
      linkUrl: `/admin/properties/${propertyId}`,
    });
  };

  const addLead = (newLead: Lead) => {
    setLeads((prev) => [newLead, ...prev]);
    addNotification({
      id: `notif-${Date.now()}`,
      targetRole: 'BROKER',
      targetUserId: newLead.brokerId,
      title: 'New Customer Lead',
      message: `${newLead.customerName} expressed interest in ${newLead.propertyTitle}.`,
      type: 'SUCCESS',
      read: false,
      createdAt: new Date().toLocaleTimeString(),
      linkUrl: '/broker/leads',
    });
  };

  const updateLeadStatus = (leadId: string, status: LeadStatus) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, status, updatedAt: new Date().toISOString().split('T')[0] } : l))
    );
    if (status === 'DEAL_CLOSED') {
      closeDeal(leadId);
    }
  };

  const addSiteVisit = (newVisit: SiteVisit) => {
    setSiteVisits((prev) => [newVisit, ...prev]);
  };

  const updateSiteVisitStatus = (visitId: string, status: any) => {
    setSiteVisits((prev) => prev.map((v) => (v.id === visitId ? { ...v, status } : v)));
  };

  const closeDeal = (leadId: string) => {
    const targetLead = leads.find((l) => l.id === leadId);
    if (!targetLead) return;

    const targetProp = properties.find((p) => p.id === targetLead.propertyId);
    const salePrice = targetProp?.price || 145000000;

    const newSaleId = `sale-${Math.floor(100 + Math.random() * 900)}`;

    const newSale: SaleRecord = {
      id: newSaleId,
      propertyId: targetLead.propertyId,
      propertyTitle: targetLead.propertyTitle,
      customerName: targetLead.customerName,
      customerPhone: targetLead.customerPhone,
      brokerId: targetLead.brokerId || 'brk-101',
      brokerName: targetLead.brokerName || 'Rajesh Sharma',
      finalSalePrice: salePrice,
      displayPrice: targetLead.propertyPrice,
      saleDate: new Date().toISOString().split('T')[0],
      status: 'Confirmed',
    };

    const newComm: CommissionRecord = {
      id: `comm-${Math.floor(1000 + Math.random() * 9000)}`,
      saleId: newSaleId,
      propertyId: targetLead.propertyId,
      propertyTitle: targetLead.propertyTitle,
      brokerId: targetLead.brokerId || 'brk-101',
      brokerName: targetLead.brokerName || 'Rajesh Sharma',
      salePrice: salePrice,
      companyCommissionPct: 2.0,
      companyCommissionAmount: salePrice * 0.02,
      brokerCommissionPct: 1.0,
      brokerCommissionAmount: salePrice * 0.01,
      paymentStatus: 'Approved',
      payoutDate: new Date().toISOString().split('T')[0],
    };

    setSales((prev) => [newSale, ...prev]);
    setCommissions((prev) => [newComm, ...prev]);
    updatePropertyStatus(targetLead.propertyId, 'SOLD');

    addNotification({
      id: `notif-${Date.now()}`,
      targetRole: 'ADMIN',
      title: 'Deal Closed & Commission Created',
      message: `${targetLead.brokerName} closed deal for ${targetLead.propertyTitle}. Commission recorded.`,
      type: 'SUCCESS',
      read: false,
      createdAt: new Date().toLocaleTimeString(),
      linkUrl: '/admin/sales',
    });
  };

  const addNotification = (notif: NotificationItem) => {
    setNotifications((prev) => [notif, ...prev]);
  };

  const markNotificationRead = (notifId: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === notifId ? { ...n, read: true } : n)));
  };

  const addActivityLog = (act: ActivityLogItem) => {
    setActivityLogs((prev) => [act, ...prev]);
  };

  return (
    <AppContext.Provider
      value={{
        properties,
        verifications,
        inspections,
        leads,
        siteVisits,
        sales,
        commissions,
        notifications,
        activityLogs,
        addProperty,
        updatePropertyStatus,
        assignLawyer,
        assignBroker,
        approveVerification,
        addLead,
        updateLeadStatus,
        addSiteVisit,
        updateSiteVisitStatus,
        closeDeal,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppState must be used within an AppStateProvider');
  }
  return context;
};
