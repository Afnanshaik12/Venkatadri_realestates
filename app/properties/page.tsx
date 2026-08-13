'use client';

import React, { useState, useMemo } from 'react';
import { PublicNavbar } from '@/components/layout/public-navbar';
import { PublicFooter } from '@/components/layout/public-footer';
import { PropertyCard } from '@/components/property/property-card';
import { FilterPanel, FilterState } from '@/components/property/filter-panel';
import { Button } from '@/components/ui/button';
import { Search, SlidersHorizontal, ArrowUpDown, X, Sparkles, Building2 } from 'lucide-react';
import { useAppState } from '@/context/state-context';

export default function PropertiesListingPage() {
  const { properties } = useAppState();

  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    locality: 'ALL',
    propertyType: 'ALL',
    maxPrice: 200000000, // 20 Cr
    bedrooms: 'ALL',
    facing: 'ALL',
    furnishing: 'ALL',
    verifiedOnly: false,
    readyToMoveOnly: false,
    sortBy: 'newest',
  });

  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const handleFilterChange = (newFilters: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const handleResetFilters = () => {
    setFilters({
      searchQuery: '',
      locality: 'ALL',
      propertyType: 'ALL',
      maxPrice: 200000000,
      bedrooms: 'ALL',
      facing: 'ALL',
      furnishing: 'ALL',
      verifiedOnly: false,
      readyToMoveOnly: false,
      sortBy: 'newest',
    });
  };

  // Filter & Sort Logic
  const filteredProperties = useMemo(() => {
    return properties.filter((prop) => {
      // Show PUBLISHED properties by default for public marketplace
      if (prop.status !== 'PUBLISHED') return false;

      // Keyword query
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        const matchesTitle = prop.title.toLowerCase().includes(query);
        const matchesLocality = prop.location.locality.toLowerCase().includes(query);
        const matchesAddress = prop.location.address.toLowerCase().includes(query);
        const matchesDesc = prop.description.toLowerCase().includes(query);
        if (!matchesTitle && !matchesLocality && !matchesAddress && !matchesDesc) {
          return false;
        }
      }

      // Locality
      if (filters.locality !== 'ALL') {
        if (!prop.location.locality.toLowerCase().includes(filters.locality.toLowerCase())) {
          return false;
        }
      }

      // Property Type
      if (filters.propertyType !== 'ALL' && prop.type !== filters.propertyType) {
        return false;
      }

      // Max Price
      if (prop.price > filters.maxPrice) {
        return false;
      }

      // Bedrooms
      if (filters.bedrooms !== 'ALL') {
        if (filters.bedrooms === '5+') {
          if (!prop.bedrooms || prop.bedrooms < 5) return false;
        } else {
          if (prop.bedrooms !== Number(filters.bedrooms)) return false;
        }
      }

      // Facing
      if (filters.facing !== 'ALL' && prop.facing !== filters.facing) {
        return false;
      }

      // Verified Only
      if (filters.verifiedOnly && !prop.verified) {
        return false;
      }

      // Ready to Move Only
      if (filters.readyToMoveOnly && !prop.readyToMove) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'price-asc') return a.price - b.price;
      if (filters.sortBy === 'price-desc') return b.price - a.price;
      if (filters.sortBy === 'views') return b.viewsCount - a.viewsCount;
      // Default: newest
      return new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime();
    });
  }, [filters, properties]);

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (filters.searchQuery) count++;
    if (filters.locality !== 'ALL') count++;
    if (filters.propertyType !== 'ALL') count++;
    if (filters.maxPrice < 200000000) count++;
    if (filters.bedrooms !== 'ALL') count++;
    if (filters.facing !== 'ALL') count++;
    if (filters.verifiedOnly) count++;
    if (filters.readyToMoveOnly) count++;
    return count;
  }, [filters]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <PublicNavbar />

      {/* Page Header */}
      <section className="bg-[#0B192C] text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" /> Physically Audited & Legally Verified
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Explore Verified Properties
            </h1>
            <p className="text-sm text-slate-300 mt-1 max-w-xl">
              Browse Hyderabad’s most sought-after villas, luxury sky residences, commercial floors, and gated plots.
            </p>
          </div>

          <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl text-xs text-slate-300 flex items-center gap-3">
            <Building2 className="w-5 h-5 text-orange-400 shrink-0" />
            <div>
              <span className="font-bold text-white block">{filteredProperties.length} Verified Properties</span>
              <span>Available for Immediate Site Visits</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-1">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block w-72 shrink-0">
            <div className="sticky top-28">
              <FilterPanel
                filters={filters}
                onFilterChange={handleFilterChange}
                onReset={handleResetFilters}
                totalResults={filteredProperties.length}
              />
            </div>
          </aside>

          {/* Results Area */}
          <div className="flex-1 min-w-0">
            {/* Top Toolbar */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs mb-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setMobileFilterOpen(true)}
                  className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2 bg-slate-100 border border-slate-300 rounded-lg text-xs font-semibold text-slate-800"
                >
                  <SlidersHorizontal className="w-4 h-4 text-orange-600" />
                  Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
                </button>

                <span className="text-xs text-slate-600 font-medium">
                  Showing <strong className="text-slate-900">{filteredProperties.length}</strong> verified listings
                </span>
              </div>

              {/* Sort By Dropdown */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-slate-500 hidden sm:inline-block flex items-center gap-1">
                  <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" /> Sort By:
                </span>
                <select
                  value={filters.sortBy}
                  onChange={(e) => handleFilterChange({ sortBy: e.target.value as any })}
                  className="px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500 cursor-pointer"
                >
                  <option value="newest">Newest First</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="views">Most Viewed</option>
                </select>
              </div>
            </div>

            {/* Active Filter Chips */}
            {activeFiltersCount > 0 && (
              <div className="flex flex-wrap items-center gap-2 mb-6">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Active:</span>

                {filters.locality !== 'ALL' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-900 text-white text-xs">
                    Location: {filters.locality}
                    <X
                      className="w-3.5 h-3.5 cursor-pointer hover:text-orange-400"
                      onClick={() => handleFilterChange({ locality: 'ALL' })}
                    />
                  </span>
                )}

                {filters.propertyType !== 'ALL' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-900 text-white text-xs">
                    Type: {filters.propertyType}
                    <X
                      className="w-3.5 h-3.5 cursor-pointer hover:text-orange-400"
                      onClick={() => handleFilterChange({ propertyType: 'ALL' })}
                    />
                  </span>
                )}

                {filters.bedrooms !== 'ALL' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-900 text-white text-xs">
                    {filters.bedrooms} BHK
                    <X
                      className="w-3.5 h-3.5 cursor-pointer hover:text-orange-400"
                      onClick={() => handleFilterChange({ bedrooms: 'ALL' })}
                    />
                  </span>
                )}

                {filters.verifiedOnly && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-700 text-white text-xs">
                    Verified Only
                    <X
                      className="w-3.5 h-3.5 cursor-pointer hover:text-amber-300"
                      onClick={() => handleFilterChange({ verifiedOnly: false })}
                    />
                  </span>
                )}

                <button
                  onClick={handleResetFilters}
                  className="text-xs font-medium text-orange-600 hover:underline ml-2 cursor-pointer"
                >
                  Clear All
                </button>
              </div>
            )}

            {/* Properties Grid */}
            {filteredProperties.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProperties.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            ) : (
              /* Empty State */
              <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-4 my-8">
                <div className="w-16 h-16 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center mx-auto">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-slate-900">No Verified Properties Match Your Criteria</h3>
                <p className="text-sm text-slate-500 max-w-md mx-auto">
                  Try adjusting your budget slider, selecting alternate localities, or clearing specific filter parameters.
                </p>
                <div className="pt-2">
                  <Button onClick={handleResetFilters} className="bg-orange-600 hover:bg-orange-700">
                    Reset All Filters
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Mobile Drawer Filter Modal */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex justify-end lg:hidden">
          <div className="w-full max-w-xs bg-white h-full overflow-y-auto p-6 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200">
                <h3 className="font-bold text-slate-900 text-lg">Filter Properties</h3>
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="p-1 rounded-md text-slate-400 hover:text-slate-800"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <FilterPanel
                filters={filters}
                onFilterChange={handleFilterChange}
                onReset={handleResetFilters}
                totalResults={filteredProperties.length}
              />
            </div>

            <div className="pt-6 border-t border-slate-200">
              <Button
                onClick={() => setMobileFilterOpen(false)}
                className="w-full bg-orange-600 hover:bg-orange-700"
              >
                Apply Filters ({filteredProperties.length} Results)
              </Button>
            </div>
          </div>
        </div>
      )}

      <PublicFooter />
    </div>
  );
}
