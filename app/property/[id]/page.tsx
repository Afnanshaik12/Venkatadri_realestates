'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { PublicNavbar } from '@/components/layout/public-navbar';
import { PublicFooter } from '@/components/layout/public-footer';
import { ImageLightbox } from '@/components/property/image-lightbox';
import { BookSiteVisitModal } from '@/components/modals/book-site-visit-modal';
import { RequestCallbackModal } from '@/components/modals/request-callback-modal';
import { ShareModal } from '@/components/modals/share-modal';
import { MOCK_PROPERTIES, MOCK_VERIFICATIONS } from '@/mock';
import {
  ShieldCheck,
  MapPin,
  Bed,
  Bath,
  Maximize2,
  Compass,
  Calendar,
  Phone,
  Share2,
  Heart,
  CheckCircle2,
  Eye,
  Building,
  Car,
  Layers,
  Sparkles,
  ArrowLeft,
  PhoneCall,
  Check,
  MessageCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function PropertyDetailPage() {
  const params = useParams();
  const propertyId = params?.id as string;

  const property = MOCK_PROPERTIES.find((p) => p.id === propertyId || p.slug === propertyId) || MOCK_PROPERTIES[0];

  const verificationRecord = MOCK_VERIFICATIONS.find((v) => v.propertyId === property.id);

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [bookVisitOpen, setBookVisitOpen] = useState(false);
  const [callbackOpen, setCallbackOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const openGallery = (index: number = 0) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <PublicNavbar />

      {/* Breadcrumb Navigation Bar */}
      <div className="bg-slate-900 text-slate-300 py-3 px-4 sm:px-6 lg:px-8 text-xs border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/" className="hover:text-amber-400">Home</Link>
            <span>/</span>
            <Link href="/properties" className="hover:text-amber-400">Properties</Link>
            <span>/</span>
            <span className="text-white font-medium truncate max-w-xs">{property.title}</span>
          </div>

          <Link href="/properties" className="text-amber-400 hover:underline flex items-center gap-1 font-medium">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Search
          </Link>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1">
        {/* Title & Top Action Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 flex-wrap mb-2">
              {property.verified ? (
                <span className="bg-emerald-600 text-white text-xs font-semibold px-3 py-1 rounded-full inline-flex items-center gap-1.5 shadow-sm">
                  <ShieldCheck className="w-4 h-4 text-amber-300" />
                  Legally Verified & Physical Audited
                </span>
              ) : (
                <span className="bg-amber-500 text-slate-950 text-xs font-semibold px-3 py-1 rounded-full">
                  Under Legal Audit
                </span>
              )}

              <span className="bg-slate-200 text-slate-700 text-xs font-bold px-2.5 py-1 rounded-md uppercase">
                ID: {property.id.toUpperCase()}
              </span>

              <span className="text-xs text-slate-500 flex items-center gap-1">
                <Eye className="w-3.5 h-3.5" /> {property.viewsCount} Views
              </span>
            </div>

            <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900">
              {property.title}
            </h1>

            <p className="text-sm text-slate-600 mt-1 flex items-center gap-1">
              <MapPin className="w-4 h-4 text-orange-600 shrink-0" />
              {property.location.address}, {property.location.locality}, {property.location.city} - {property.location.pincode}
            </p>
          </div>

          {/* Price & Primary Action Buttons */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
            <div>
              <span className="text-xs text-slate-500 font-bold uppercase tracking-wider block">Verified Selling Price</span>
              <span className="font-serif text-3xl font-bold text-slate-900">{property.displayPrice}</span>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsSaved(!isSaved)}
                className={isSaved ? 'text-rose-600 border-rose-200 bg-rose-50' : ''}
              >
                <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                {isSaved ? 'Saved' : 'Save'}
              </Button>
              <Button variant="outline" size="sm" onClick={() => setShareOpen(true)}>
                <Share2 className="w-4 h-4" /> Share
              </Button>
            </div>
          </div>
        </div>

        {/* 1. PROFESSIONAL IMAGE GALLERY */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-10 rounded-2xl overflow-hidden shadow-md">
          {/* Main Cover Image */}
          <div
            onClick={() => openGallery(0)}
            className="md:col-span-2 relative h-80 md:h-96 group cursor-pointer overflow-hidden bg-slate-900"
          >
            <img
              src={property.images[0]}
              alt={property.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/10 transition-colors" />
            <span className="absolute bottom-4 left-4 bg-slate-950/80 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-lg font-medium flex items-center gap-1.5">
              <Maximize2 className="w-3.5 h-3.5" /> View High-Res Cover Photo
            </span>
          </div>

          {/* Sub Images Grid */}
          <div className="md:col-span-2 grid grid-cols-2 gap-3 h-80 md:h-96">
            {property.images.slice(1, 5).map((img, idx) => {
              const isLast = idx === 3 && property.images.length > 5;
              return (
                <div
                  key={idx}
                  onClick={() => openGallery(idx + 1)}
                  className="relative h-full group cursor-pointer overflow-hidden bg-slate-900"
                >
                  <img
                    src={img}
                    alt={`Property photo ${idx + 2}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {isLast ? (
                    <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center text-white font-bold text-base">
                      +{property.images.length - 4} More Photos
                    </div>
                  ) : (
                    <div className="absolute inset-0 bg-slate-950/10 group-hover:bg-transparent transition-colors" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. MAIN LAYOUT GRID: Left Details, Right Sticky Contact Card */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            {/* PUBLIC LEGAL VERIFICATION SEAL BOX */}
            <div className="bg-gradient-to-br from-emerald-950 via-[#0B192C] to-slate-900 text-white rounded-2xl p-6 sm:p-8 border border-emerald-500/40 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full filter blur-3xl pointer-events-none" />

              <div className="flex items-start justify-between gap-4 border-b border-emerald-500/30 pb-4 mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-emerald-600 text-amber-300 flex items-center justify-center shrink-0 shadow-lg">
                    <ShieldCheck className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                      Legal Verification Audit Standard
                    </h3>
                    <p className="text-xs text-amber-400 font-medium">
                      Audited by Advocate Suresh Varma (TS Bar Council)
                    </p>
                  </div>
                </div>

                {property.verificationDate && (
                  <span className="text-[11px] bg-emerald-900/80 text-emerald-200 px-3 py-1 rounded-full border border-emerald-700/60 shrink-0">
                    Verified: {property.verificationDate}
                  </span>
                )}
              </div>

              <p className="text-sm text-slate-200 leading-relaxed mb-6 font-normal">
                {verificationRecord?.publicSummary ||
                  'This property has successfully passed complete 30-year Encumbrance Certificate checks, GHMC layout approval verification, and owner title deed validation.'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
                <div className="flex items-center gap-2 bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>30-Year Encumbrance Certificate (Nil EC)</span>
                </div>
                <div className="flex items-center gap-2 bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Clear Link Title Deed & Revenue Records</span>
                </div>
                <div className="flex items-center gap-2 bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Municipal Layout & Building Permits Valid</span>
                </div>
                <div className="flex items-center gap-2 bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Zero Litigation / Bank Loan Default Risk</span>
                </div>
              </div>
            </div>

            {/* KEY SPECIFICATIONS MATRIX */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
              <h3 className="font-serif text-xl font-bold text-slate-900">Property Overview</h3>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex flex-col">
                  <span className="text-xs text-slate-500 font-medium">Built-Up Area</span>
                  <span className="font-bold text-slate-900 text-lg mt-1 flex items-center gap-1">
                    <Maximize2 className="w-4 h-4 text-orange-600" /> {property.areaSqFt} sq.ft
                  </span>
                </div>

                {property.bedrooms && (
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex flex-col">
                    <span className="text-xs text-slate-500 font-medium">Bedrooms</span>
                    <span className="font-bold text-slate-900 text-lg mt-1 flex items-center gap-1">
                      <Bed className="w-4 h-4 text-orange-600" /> {property.bedrooms} BHK
                    </span>
                  </div>
                )}

                {property.bathrooms && (
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex flex-col">
                    <span className="text-xs text-slate-500 font-medium">Bathrooms</span>
                    <span className="font-bold text-slate-900 text-lg mt-1 flex items-center gap-1">
                      <Bath className="w-4 h-4 text-orange-600" /> {property.bathrooms} Baths
                    </span>
                  </div>
                )}

                {property.facing && (
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex flex-col">
                    <span className="text-xs text-slate-500 font-medium">Facing</span>
                    <span className="font-bold text-slate-900 text-lg mt-1 flex items-center gap-1">
                      <Compass className="w-4 h-4 text-orange-600" /> {property.facing}
                    </span>
                  </div>
                )}

                {property.parkingSpaces && (
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex flex-col">
                    <span className="text-xs text-slate-500 font-medium">Car Parking</span>
                    <span className="font-bold text-slate-900 text-lg mt-1 flex items-center gap-1">
                      <Car className="w-4 h-4 text-orange-600" /> {property.parkingSpaces} Vehicles
                    </span>
                  </div>
                )}

                {property.furnishing && (
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex flex-col">
                    <span className="text-xs text-slate-500 font-medium">Furnishing</span>
                    <span className="font-bold text-slate-900 text-base mt-1 truncate">
                      {property.furnishing}
                    </span>
                  </div>
                )}

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex flex-col">
                  <span className="text-xs text-slate-500 font-medium">Possession</span>
                  <span className="font-bold text-slate-900 text-base mt-1">
                    {property.readyToMove ? 'Ready to Move' : 'Under Const.'}
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex flex-col">
                  <span className="text-xs text-slate-500 font-medium">Listed Date</span>
                  <span className="font-bold text-slate-900 text-base mt-1">
                    {property.submittedAt}
                  </span>
                </div>
              </div>
            </div>

            {/* DESCRIPTION */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-3">
              <h3 className="font-serif text-xl font-bold text-slate-900">About Property</h3>
              <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                {property.description}
              </p>
            </div>

            {/* AMENITIES */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
              <h3 className="font-serif text-xl font-bold text-slate-900">Verified Amenities</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {property.amenities.map((amenity, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2.5 p-3 rounded-lg bg-slate-50 border border-slate-100 text-xs font-semibold text-slate-800"
                  >
                    <div className="w-5 h-5 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* NEARBY PLACES */}
            {property.nearbyPlaces && property.nearbyPlaces.length > 0 && (
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
                <h3 className="font-serif text-xl font-bold text-slate-900">Landmarks & Connectivity</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {property.nearbyPlaces.map((place, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-100 text-xs"
                    >
                      <span className="font-medium text-slate-800">{place.name}</span>
                      <span className="font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded">
                        {place.distance}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT SIDEBAR: STICKY AGENT CONTACT & BOOKING CARD */}
          <div className="space-y-6">
            <div className="sticky top-28 bg-white rounded-2xl border border-slate-200/90 shadow-xl p-6 space-y-6">
              <div>
                <span className="text-xs font-bold text-orange-600 uppercase tracking-widest block mb-1">
                  Verified Selling Agent
                </span>
                <div className="flex items-center gap-3 mt-2">
                  <div className="w-12 h-12 rounded-full bg-slate-900 text-amber-400 font-bold text-lg flex items-center justify-center shadow-md">
                    RS
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-base">
                      {property.assignedBrokerName || 'Rajesh Sharma'}
                    </h4>
                    <span className="text-xs text-slate-500 block">
                      Licensed Broker • RERA-TS-2023-8849
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-slate-100">
                <Button
                  onClick={() => setBookVisitOpen(true)}
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3.5 text-sm shadow-md"
                >
                  <Calendar className="w-4 h-4 mr-2" /> Schedule Site Visit
                </Button>

                <Button
                  variant="outline"
                  onClick={() => setCallbackOpen(true)}
                  className="w-full border-slate-300 text-slate-800 font-semibold py-3 text-sm"
                >
                  <PhoneCall className="w-4 h-4 mr-2 text-orange-600" /> Request Agent Callback
                </Button>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-2">
                <div className="flex items-center gap-2 text-slate-900 font-semibold">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>No Price Markups</span>
                </div>
                <p>
                  Venkatadri Properties enforces verified pricing directly from inspected owners. Zero hidden commission inflation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Lightbox & Modals */}
      <ImageLightbox
        images={property.images}
        initialIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        title={property.title}
      />

      <BookSiteVisitModal
        property={property}
        isOpen={bookVisitOpen}
        onClose={() => setBookVisitOpen(false)}
      />

      <RequestCallbackModal
        property={property}
        isOpen={callbackOpen}
        onClose={() => setCallbackOpen(false)}
      />

      <ShareModal
        property={property}
        isOpen={shareOpen}
        onClose={() => setShareOpen(false)}
      />

      <PublicFooter />
    </div>
  );
}
