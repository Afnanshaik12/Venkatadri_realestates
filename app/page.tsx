'use client';

import React from 'react';
import Link from 'next/link';
import { PublicNavbar } from '@/components/layout/public-navbar';
import { PublicFooter } from '@/components/layout/public-footer';
import { PropertyCard } from '@/components/property/property-card';
import { MOCK_PROPERTIES } from '@/mock';
import {
  ShieldCheck,
  Search,
  Building2,
  Scale,
  Award,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Play,
  TrendingUp,
  FileSearch,
  Check,
  Compass,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppState } from '@/context/state-context';

export default function HomePage() {
  const { properties } = useAppState();
  const publishedProperties = properties.filter((p) => p.status === 'PUBLISHED');

  const categories = [
    { name: 'Luxury Villas', count: '14 Available', type: 'Villa', icon: '🏡', image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&q=80&w=600' },
    { name: 'Sky Apartments', count: '28 Available', type: 'Apartment', icon: '🏢', image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=600' },
    { name: 'Gated Villa Plots', count: '19 Available', type: 'Plot / Land', icon: '📐', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=600' },
    { name: 'Commercial Floors', count: '8 Available', type: 'Commercial', icon: '🏙️', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <PublicNavbar />

      {/* 1. HERO SECTION */}
      <section className="relative bg-[#0B192C] text-white py-24 lg:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Ambient Light Gradients */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-600/15 rounded-full filter blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-amber-500/10 rounded-full filter blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/90 border border-amber-500/30 text-amber-400 text-xs font-semibold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              VERIFIED PROPERTIES • TRUSTED DECISIONS
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.12]">
              Find a property you can{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500">
                trust without doubt
              </span>
              .
            </h1>

            <p className="text-lg text-slate-300 font-normal leading-relaxed max-w-2xl">
              Discover professionally inspected and 30-year legally verified properties across Hyderabad. Our certified team guides you from property discovery and site visit through to flawless sale execution.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link href="/properties">
                <Button size="lg" className="bg-orange-600 hover:bg-orange-700 font-semibold shadow-lg shadow-orange-950/20">
                  Explore Verified Properties <ArrowRight className="w-5 h-5 ml-1" />
                </Button>
              </Link>
              <Link href="/sell-property">
                <Button size="lg" variant="outline" className="border-slate-700 text-slate-200 hover:bg-slate-800">
                  Sell Your Property
                </Button>
              </Link>
            </div>
          </div>

          {/* Search Box Card */}
          <div className="mt-14 bg-white/95 backdrop-blur-md p-5 sm:p-7 rounded-2xl shadow-2xl text-slate-900 border border-slate-200/90">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Location / Area
                </label>
                <select className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 cursor-pointer">
                  <option>All Hyderabad Localities</option>
                  <option>Jubilee Hills</option>
                  <option>Financial District / Gachibowli</option>
                  <option>Hitec City</option>
                  <option>Mokila</option>
                  <option>Kokapet</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Property Category
                </label>
                <select className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 cursor-pointer">
                  <option>All Property Types</option>
                  <option>Villa</option>
                  <option>Apartment</option>
                  <option>Plot / Land</option>
                  <option>Commercial</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Budget Expectation
                </label>
                <select className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 cursor-pointer">
                  <option>Any Budget</option>
                  <option>Under ₹2 Cr</option>
                  <option>₹2 Cr - ₹5 Cr</option>
                  <option>₹5 Cr - ₹15 Cr</option>
                  <option>₹15 Cr+</option>
                </select>
              </div>

              <div className="flex items-end">
                <Link href="/properties" className="w-full">
                  <Button className="w-full h-11 bg-[#0B192C] hover:bg-[#070E1C] text-white font-semibold shadow-md">
                    <Search className="w-4 h-4 mr-2 text-orange-400" /> Search Marketplace
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST STATS BAR */}
      <section className="bg-slate-900 border-b border-slate-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <span className="font-serif text-3xl sm:text-4xl font-bold text-amber-400">100%</span>
              <p className="text-xs text-slate-400 uppercase tracking-wider mt-1">Title Verification Audit</p>
            </div>
            <div>
              <span className="font-serif text-3xl sm:text-4xl font-bold text-white">₹850+ Cr</span>
              <p className="text-xs text-slate-400 uppercase tracking-wider mt-1">Transactions Closed</p>
            </div>
            <div>
              <span className="font-serif text-3xl sm:text-4xl font-bold text-amber-400">450+</span>
              <p className="text-xs text-slate-400 uppercase tracking-wider mt-1">Physical Site Inspections</p>
            </div>
            <div>
              <span className="font-serif text-3xl sm:text-4xl font-bold text-white">0</span>
              <p className="text-xs text-slate-400 uppercase tracking-wider mt-1">Litigation Disputes Recorded</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CATEGORY EXPLORER */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold text-orange-600 uppercase tracking-widest block mb-2">
            Curated Collections
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
            Explore Property Portfolios
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            Choose from physically verified luxury villas, sky apartments, gated plots, and commercial floors.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <Link key={cat.name} href={`/properties?type=${encodeURIComponent(cat.type)}`}>
              <div className="group relative rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 h-64 flex flex-col justify-end p-6 cursor-pointer">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
                <div className="relative z-10 text-white">
                  <span className="text-2xl mb-1 block">{cat.icon}</span>
                  <h3 className="font-serif text-xl font-bold">{cat.name}</h3>
                  <span className="text-xs text-amber-400 font-medium">{cat.count}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. FEATURED VERIFIED PROPERTIES */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full bg-slate-100/60 rounded-3xl border border-slate-200/80 mb-20">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-bold text-orange-600 uppercase tracking-widest block mb-2">
              Verified Marketplace
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
              Featured Verified Listings
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Every property listed here has completed physical field audit and lawyer title verification.
            </p>
          </div>
          <Link href="/properties">
            <Button variant="outline" className="border-slate-300">
              View All Marketplace Properties ({publishedProperties.length})
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {publishedProperties.map((prop) => (
            <PropertyCard key={prop.id} property={prop} />
          ))}
        </div>
      </section>

      {/* 5. VERIFICATION PROCESS SHOWCASE */}
      <section className="py-20 bg-[#0B192C] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block mb-2">
              Our 3-Tier Verification Engine
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              How We Eliminate Property Risk
            </h2>
            <p className="text-sm text-slate-300 mt-2">
              No unverified listings. No undisclosed litigation. No price inflation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-900/90 border border-slate-800 p-8 rounded-2xl relative">
              <div className="w-12 h-12 rounded-xl bg-orange-600 text-white flex items-center justify-center font-bold text-lg mb-6 shadow-md">
                1
              </div>
              <h3 className="font-serif text-xl font-bold text-white mb-2">Physical Field Audit</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Field teams inspect boundaries, take 4K photos/videos, verify GPS tags, measure exact dimensions, and conduct neighborhood interviews.
              </p>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 p-8 rounded-2xl relative">
              <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-lg mb-6 shadow-md">
                2
              </div>
              <h3 className="font-serif text-xl font-bold text-white mb-2">30-Year Title Search</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Senior panel advocates inspect 30-year Encumbrance Certificates, Sale Deeds, HMDA/GHMC layout approvals, RERA permits, and property tax receipts.
              </p>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 p-8 rounded-2xl relative">
              <div className="w-12 h-12 rounded-xl bg-amber-500 text-slate-950 font-bold text-lg flex items-center justify-center mb-6 shadow-md">
                3
              </div>
              <h3 className="font-serif text-xl font-bold text-white mb-2">Admin Certified Publishing</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Only properties approved by both physical inspectors and panel advocates receive our Verified Badge and are published to the public marketplace.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. VIRTUAL DRONE TOURS CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="bg-gradient-to-br from-slate-900 to-[#0B192C] rounded-3xl p-8 sm:p-14 text-white relative overflow-hidden border border-slate-800 shadow-2xl">
          <div className="max-w-xl space-y-6 relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-600/20 text-orange-400 border border-orange-500/30 text-xs font-semibold uppercase tracking-wider">
              <Play className="w-3.5 h-3.5 fill-current" /> 4K Aerial Drone Tours
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold leading-tight">
              Experience Properties from Above Before Scheduling a Visit
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Explore 360-degree aerial perspectives of gated communities, surrounding landmarks, access roads, and layout topographies.
            </p>
            <div>
              <Link href="/drone-tours">
                <Button className="bg-orange-600 hover:bg-orange-700 text-white font-semibold">
                  Watch Aerial Drone Tours
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. SELL PROPERTY CALLOUT */}
      <section className="bg-orange-600 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">Are You a Property Owner or Broker?</h2>
            <p className="text-orange-100 mt-2 max-w-xl text-sm">
              List your property with Venkatadri. Get certified legal title verification and connect with serious, high-intent buyers.
            </p>
          </div>
          <Link href="/sell-property" className="shrink-0">
            <Button size="lg" className="bg-slate-900 hover:bg-slate-950 text-white font-semibold px-8 py-4 shadow-xl">
              Submit Property For Verification
            </Button>
          </Link>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
