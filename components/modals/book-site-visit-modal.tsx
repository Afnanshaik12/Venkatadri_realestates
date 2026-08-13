'use client';

import React, { useState } from 'react';
import { X, Calendar, Clock, Phone, User, Mail, ShieldCheck, CheckCircle2, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MOCK_LEADS, MOCK_SITE_VISITS } from '@/mock';
import { Property } from '@/types';

interface BookSiteVisitModalProps {
  property: Property;
  isOpen: boolean;
  onClose: () => void;
}

export const BookSiteVisitModal: React.FC<BookSiteVisitModalProps> = ({
  property,
  isOpen,
  onClose,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    preferredDate: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0], // 2 days from now
    preferredTime: '11:00 AM',
    notes: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [generatedLeadId, setGeneratedLeadId] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.name.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }

    const cleanPhone = formData.phone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (formData.email && formData.email.trim() !== '') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        setErrorMsg('Please enter a valid email address (e.g. name@gmail.com).');
        return;
      }
    }

    setIsLoading(true);

    setTimeout(() => {
      const newLeadId = `lead-${Math.floor(1000 + Math.random() * 9000)}`;
      const newVisitId = `sv-${Math.floor(8000 + Math.random() * 1000)}`;

      // Push to in-memory mock data so Admin & Broker see it
      MOCK_LEADS.unshift({
        id: newLeadId,
        customerName: formData.name,
        customerPhone: `+91 ${cleanPhone}`,
        customerEmail: formData.email || undefined,
        propertyId: property.id,
        propertyTitle: property.title,
        propertyPrice: property.displayPrice,
        brokerId: property.assignedBrokerId || 'brk-101',
        brokerName: property.assignedBrokerName || 'Rajesh Sharma',
        status: 'SITE_VISIT_SCHEDULED',
        budget: property.displayPrice,
        preferredVisitDate: formData.preferredDate,
        preferredTime: formData.preferredTime,
        notes: formData.notes,
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0],
      });

      MOCK_SITE_VISITS.unshift({
        id: newVisitId,
        leadId: newLeadId,
        propertyId: property.id,
        propertyTitle: property.title,
        customerName: formData.name,
        customerPhone: `+91 ${cleanPhone}`,
        brokerId: property.assignedBrokerId || 'brk-101',
        brokerName: property.assignedBrokerName || 'Rajesh Sharma',
        scheduledDate: formData.preferredDate,
        scheduledTime: formData.preferredTime,
        meetingPoint: `${property.location.locality} Entrance Gate`,
        status: 'Upcoming',
        notes: formData.notes,
      });

      setGeneratedLeadId(newLeadId.toUpperCase());
      setIsLoading(false);
      setIsSuccess(true);
    }, 1000);
  };

  const handleResetAndClose = () => {
    setIsSuccess(false);
    setFormData({
      name: '',
      phone: '',
      email: '',
      preferredDate: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
      preferredTime: '11:00 AM',
      notes: '',
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200 animate-fadeIn">
        {/* Header */}
        <div className="bg-[#0B192C] text-white p-6 relative">
          <button
            onClick={handleResetAndClose}
            className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-orange-600/20 text-orange-400 border border-orange-500/30 text-[11px] font-semibold uppercase tracking-wider mb-2">
            <Building2 className="w-3.5 h-3.5" /> Site Visit Appointment
          </div>
          <h3 className="font-serif font-bold text-xl text-white">Book Site Inspection Visit</h3>
          <p className="text-xs text-slate-300 mt-1 line-clamp-1">
            {property.title} • {property.displayPrice}
          </p>
        </div>

        {/* Content Body */}
        {!isSuccess ? (
          <form noValidate onSubmit={handleSubmit} className="p-6 space-y-4">
            {errorMsg && (
              <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
                {errorMsg}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Full Name <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Kumar"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Mobile Number <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    placeholder="9876543210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Email (Optional)
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Preferred Date <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Preferred Time <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Clock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <select
                    value={formData.preferredTime}
                    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 cursor-pointer"
                  >
                    <option value="10:00 AM">10:00 AM Morning</option>
                    <option value="11:30 AM">11:30 AM Morning</option>
                    <option value="02:00 PM">02:00 PM Afternoon</option>
                    <option value="04:30 PM">04:30 PM Evening</option>
                  </select>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Specific Requests / Notes
              </label>
              <textarea
                rows={2}
                placeholder="Any special requirements, family members attending, etc..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div className="pt-2">
              <Button
                type="submit"
                isLoading={isLoading}
                className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3"
              >
                Confirm Site Visit Booking
              </Button>
            </div>
          </form>
        ) : (
          /* Success Screen */
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div>
              <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">
                Booking Confirmed #{generatedLeadId}
              </span>
              <h3 className="font-serif text-2xl font-bold text-slate-900 mt-1">
                Site Visit Scheduled!
              </h3>
              <p className="text-xs text-slate-600 mt-2 max-w-sm mx-auto">
                Assigned Agent <strong className="text-slate-900">{property.assignedBrokerName || 'Rajesh Sharma'}</strong> will contact you via WhatsApp / Call to confirm meeting location at {property.location.locality}.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-left text-xs text-slate-700 space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-500">Property:</span>
                <span className="font-semibold text-slate-900 line-clamp-1">{property.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Scheduled Date:</span>
                <span className="font-semibold text-slate-900">{formData.preferredDate} at {formData.preferredTime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Customer Mobile:</span>
                <span className="font-semibold text-slate-900">+91 {formData.phone}</span>
              </div>
            </div>

            <div className="pt-2">
              <Button onClick={handleResetAndClose} className="w-full bg-[#0B192C] text-white">
                Done
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
