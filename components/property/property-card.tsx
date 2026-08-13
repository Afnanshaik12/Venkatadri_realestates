'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Property } from '@/types';
import { ShieldCheck, Heart, MapPin, Bed, Bath, Maximize2, Compass, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface PropertyCardProps {
  property: Property;
  className?: string;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property, className }) => {
  const [isSaved, setIsSaved] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  return (
    <div
      className={cn(
        'group bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col',
        className
      )}
    >
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden bg-slate-900 group">
        <img
          src={property.images[activeImageIndex] || property.images[0]}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Gradient Overlay for badges */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-slate-950/40 pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
          <div className="flex items-center gap-1.5">
            {property.verified ? (
              <span className="bg-emerald-600/95 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
                Legally Verified
              </span>
            ) : (
              <span className="bg-amber-500/90 backdrop-blur-md text-slate-950 text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-md">
                Under Verification
              </span>
            )}
            {property.featured && (
              <span className="bg-orange-600/90 backdrop-blur-md text-white text-[11px] font-semibold px-2 py-1 rounded-full">
                Featured
              </span>
            )}
          </div>

          <button
            onClick={(e) => {
              e.preventDefault();
              setIsSaved(!isSaved);
            }}
            className={cn(
              'w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition-transform active:scale-90',
              isSaved ? 'bg-rose-600 text-white' : 'bg-slate-900/60 text-white hover:bg-slate-900'
            )}
            title={isSaved ? 'Remove from Saved' : 'Save Property'}
          >
            <Heart className={cn('w-4 h-4', isSaved && 'fill-current')} />
          </button>
        </div>

        {/* Image Indicator Dots if multiple images */}
        {property.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
            {property.images.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveImageIndex(idx);
                }}
                className={cn(
                  'h-1.5 rounded-full transition-all',
                  activeImageIndex === idx ? 'w-5 bg-orange-500' : 'w-1.5 bg-white/60 hover:bg-white'
                )}
              />
            ))}
          </div>
        )}

        {/* Price Tag */}
        <div className="absolute bottom-3 right-3 bg-slate-950/85 backdrop-blur-md text-white px-3 py-1 rounded-lg text-sm font-bold shadow-lg border border-white/10">
          {property.displayPrice}
        </div>
      </div>

      {/* Property Details */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-orange-600 font-bold uppercase tracking-wider">
            <span>{property.type}</span>
            {property.facing && (
              <span className="text-slate-500 font-normal normal-case flex items-center gap-1">
                <Compass className="w-3 h-3 text-slate-400" /> {property.facing} Facing
              </span>
            )}
          </div>

          <Link href={`/property/${property.id}`} className="block group-hover:text-orange-600 transition-colors">
            <h3 className="font-serif text-lg font-bold text-slate-900 mt-1 line-clamp-1">
              {property.title}
            </h3>
          </Link>

          <p className="text-xs text-slate-500 mt-1 flex items-center gap-1 line-clamp-1">
            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            {property.location.locality}, {property.location.city}
          </p>
        </div>

        {/* Specs Pill Summary */}
        <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-3 gap-2 text-center text-xs text-slate-600">
          <div className="bg-slate-50 py-1.5 rounded-md border border-slate-100 flex flex-col items-center justify-center">
            <span className="text-slate-400 text-[10px]">Area</span>
            <span className="font-semibold text-slate-800 flex items-center gap-1">
              <Maximize2 className="w-3 h-3 text-slate-400" />
              {property.areaSqFt} <span className="text-[10px] text-slate-400">sq.ft</span>
            </span>
          </div>

          {property.bedrooms ? (
            <div className="bg-slate-50 py-1.5 rounded-md border border-slate-100 flex flex-col items-center justify-center">
              <span className="text-slate-400 text-[10px]">Bedrooms</span>
              <span className="font-semibold text-slate-800 flex items-center gap-1">
                <Bed className="w-3 h-3 text-slate-400" />
                {property.bedrooms} BHK
              </span>
            </div>
          ) : (
            <div className="bg-slate-50 py-1.5 rounded-md border border-slate-100 flex flex-col items-center justify-center">
              <span className="text-slate-400 text-[10px]">Ready</span>
              <span className="font-semibold text-slate-800">{property.readyToMove ? 'Immediate' : 'Under Const.'}</span>
            </div>
          )}

          {property.bathrooms ? (
            <div className="bg-slate-50 py-1.5 rounded-md border border-slate-100 flex flex-col items-center justify-center">
              <span className="text-slate-400 text-[10px]">Baths</span>
              <span className="font-semibold text-slate-800 flex items-center gap-1">
                <Bath className="w-3 h-3 text-slate-400" />
                {property.bathrooms} Baths
              </span>
            </div>
          ) : (
            <div className="bg-slate-50 py-1.5 rounded-md border border-slate-100 flex flex-col items-center justify-center">
              <span className="text-slate-400 text-[10px]">Furnishing</span>
              <span className="font-semibold text-slate-800 truncate px-1">{property.furnishing || 'N/A'}</span>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="mt-4 flex items-center justify-between">
          <span className="text-[11px] text-slate-400 flex items-center gap-1">
            <Eye className="w-3 h-3" /> {property.viewsCount} views
          </span>

          <Link href={`/property/${property.id}`}>
            <Button size="sm" variant="outline" className="text-xs font-semibold hover:bg-orange-600 hover:text-white hover:border-orange-600 transition-colors">
              View Property →
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
