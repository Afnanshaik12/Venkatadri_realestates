'use client';

import React, { useState } from 'react';
import { X, PhoneCall, CheckCircle2, User, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Property } from '@/types';
import { MOCK_LEADS } from '@/mock';

interface RequestCallbackModalProps {
  property: Property;
  isOpen: boolean;
  onClose: () => void;
}

export const RequestCallbackModal: React.FC<RequestCallbackModalProps> = ({
  property,
  isOpen,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [callWindow, setCallWindow] = useState('Immediate');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim()) {
      setErrorMsg('Please enter your name');
      return;
    }
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      MOCK_LEADS.unshift({
        id: `lead-${Math.floor(1000 + Math.random() * 9000)}`,
        customerName: name,
        customerPhone: `+91 ${cleanPhone}`,
        propertyId: property.id,
        propertyTitle: property.title,
        propertyPrice: property.displayPrice,
        brokerId: property.assignedBrokerId || 'brk-101',
        brokerName: property.assignedBrokerName || 'Rajesh Sharma',
        status: 'NEW',
        budget: property.displayPrice,
        notes: `Callback Requested. Time Window: ${callWindow}`,
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0],
      });

      setIsLoading(false);
      setIsSuccess(true);
    }, 800);
  };

  const handleClose = () => {
    setIsSuccess(false);
    setName('');
    setPhone('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-200 animate-fadeIn">
        <div className="bg-[#0B192C] text-white p-6 relative">
          <button onClick={handleClose} className="absolute top-4 right-4 text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
          <div className="inline-flex items-center gap-1 text-orange-400 text-xs font-semibold uppercase mb-1">
            <PhoneCall className="w-3.5 h-3.5" /> Instant Agent Callback
          </div>
          <h3 className="font-serif font-bold text-xl text-white">Request Callback</h3>
          <p className="text-xs text-slate-300 mt-1 line-clamp-1">{property.title}</p>
        </div>

        {!isSuccess ? (
          <form noValidate onSubmit={handleSubmit} className="p-6 space-y-4">
            {errorMsg && (
              <div className="p-2.5 rounded bg-rose-50 border border-rose-200 text-xs text-rose-700">
                {errorMsg}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Your Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Mobile Number
              </label>
              <div className="relative">
                <PhoneCall className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  required
                  placeholder="9876543210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Preferred Call Window
              </label>
              <div className="relative">
                <Clock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <select
                  value={callWindow}
                  onChange={(e) => setCallWindow(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 cursor-pointer"
                >
                  <option value="Immediate">Within 15 Minutes (Immediate)</option>
                  <option value="Morning">Morning (9 AM - 12 PM)</option>
                  <option value="Afternoon">Afternoon (12 PM - 4 PM)</option>
                  <option value="Evening">Evening (4 PM - 8 PM)</option>
                </select>
              </div>
            </div>

            <Button
              type="submit"
              isLoading={isLoading}
              className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3"
            >
              Request Call Now
            </Button>
          </form>
        ) : (
          <div className="p-8 text-center space-y-3">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-xl font-bold text-slate-900">Callback Requested!</h3>
            <p className="text-xs text-slate-600">
              Agent <strong>{property.assignedBrokerName || 'Rajesh Sharma'}</strong> will call you back ({callWindow}).
            </p>
            <Button onClick={handleClose} className="w-full bg-slate-900 text-white mt-4">
              Close
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
