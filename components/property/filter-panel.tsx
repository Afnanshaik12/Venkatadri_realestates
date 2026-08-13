'use client';

import React from 'react';
import { Search, Filter, RotateCcw, ShieldCheck, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

export interface FilterState {
  searchQuery: string;
  locality: string;
  propertyType: string;
  maxPrice: number; // in INR
  bedrooms: string;
  facing: string;
  furnishing: string;
  verifiedOnly: boolean;
  readyToMoveOnly: boolean;
  sortBy: 'price-asc' | 'price-desc' | 'newest' | 'views';
}

interface FilterPanelProps {
  filters: FilterState;
  onFilterChange: (newFilters: Partial<FilterState>) => void;
  onReset: () => void;
  totalResults: number;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({
  filters,
  onFilterChange,
  onReset,
  totalResults,
}) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-orange-600" />
          <h2 className="font-semibold text-slate-900 text-base">Filter Properties</h2>
          <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-medium ml-1">
            {totalResults} listings
          </span>
        </div>
        <button
          onClick={onReset}
          className="text-xs text-slate-500 hover:text-orange-600 flex items-center gap-1 transition-colors font-medium cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset Filters
        </button>
      </div>

      {/* Keyword Search */}
      <div>
        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
          Keyword Search
        </label>
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by villa name, locality..."
            value={filters.searchQuery}
            onChange={(e) => onFilterChange({ searchQuery: e.target.value })}
            className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all"
          />
        </div>
      </div>

      {/* Locality */}
      <div>
        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
          Location / Area
        </label>
        <select
          value={filters.locality}
          onChange={(e) => onFilterChange({ locality: e.target.value })}
          className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 cursor-pointer"
        >
          <option value="ALL">All Hyderabad Localities</option>
          <option value="Jubilee Hills">Jubilee Hills</option>
          <option value="Financial District">Financial District / Gachibowli</option>
          <option value="Hitec City">Hitec City</option>
          <option value="Mokila">Mokila</option>
          <option value="Kokapet">Kokapet</option>
          <option value="Kondapur">Kondapur</option>
          <option value="Tellapur">Tellapur</option>
          <option value="Gandipet">Gandipet</option>
        </select>
      </div>

      {/* Property Type */}
      <div>
        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
          Property Type
        </label>
        <select
          value={filters.propertyType}
          onChange={(e) => onFilterChange({ propertyType: e.target.value })}
          className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 cursor-pointer"
        >
          <option value="ALL">All Property Types</option>
          <option value="Villa">Villa</option>
          <option value="Apartment">Apartment</option>
          <option value="Plot / Land">Plot / Land</option>
          <option value="Commercial">Commercial</option>
          <option value="Gated Community Villa">Gated Community Villa</option>
        </select>
      </div>

      {/* Max Budget Slider */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
            Max Budget
          </label>
          <span className="text-xs font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded border border-orange-100">
            {filters.maxPrice >= 200000000
              ? 'Any Budget'
              : `Up to ₹${(filters.maxPrice / 10000000).toFixed(2)} Cr`}
          </span>
        </div>
        <input
          type="range"
          min={10000000}
          max={200000000}
          step={5000000}
          value={filters.maxPrice}
          onChange={(e) => onFilterChange({ maxPrice: Number(e.target.value) })}
          className="w-full accent-orange-600 cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-medium">
          <span>₹1 Cr</span>
          <span>₹10 Cr</span>
          <span>₹20 Cr+</span>
        </div>
      </div>

      {/* Bedrooms Pill Selector */}
      <div>
        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
          Bedrooms (BHK)
        </label>
        <div className="grid grid-cols-5 gap-1.5">
          {['ALL', '2', '3', '4', '5+'].map((bhk) => (
            <button
              key={bhk}
              onClick={() => onFilterChange({ bedrooms: bhk })}
              className={`py-1.5 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                filters.bedrooms === bhk
                  ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {bhk === 'ALL' ? 'Any' : `${bhk} BHK`}
            </button>
          ))}
        </div>
      </div>

      {/* Facing Direction */}
      <div>
        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
          Facing Direction
        </label>
        <select
          value={filters.facing}
          onChange={(e) => onFilterChange({ facing: e.target.value })}
          className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-orange-500 cursor-pointer"
        >
          <option value="ALL">Any Facing Direction</option>
          <option value="East">East</option>
          <option value="West">West</option>
          <option value="North">North</option>
          <option value="South">South</option>
          <option value="North-East">North-East</option>
        </select>
      </div>

      {/* Checkbox Toggles */}
      <div className="pt-2 space-y-3 border-t border-slate-100">
        <label className="flex items-center gap-2.5 text-xs font-medium text-slate-700 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={filters.verifiedOnly}
            onChange={(e) => onFilterChange({ verifiedOnly: e.target.checked })}
            className="w-4 h-4 text-orange-600 rounded focus:ring-orange-500 cursor-pointer"
          />
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            Legally Verified Properties Only
          </span>
        </label>

        <label className="flex items-center gap-2.5 text-xs font-medium text-slate-700 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={filters.readyToMoveOnly}
            onChange={(e) => onFilterChange({ readyToMoveOnly: e.target.checked })}
            className="w-4 h-4 text-orange-600 rounded focus:ring-orange-500 cursor-pointer"
          />
          <span>Ready to Move In Only</span>
        </label>
      </div>
    </div>
  );
};
