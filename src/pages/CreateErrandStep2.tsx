import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function CreateErrandStep2() {
  const navigate = useNavigate();
  const [description, setDescription] = useState('');
  const [pickupLocation, setPickupLocation] = useState('');
  const [dropoffLocation, setDropoffLocation] = useState('');

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-background-dark flex flex-col">
      {/* Header */}
      <header className="bg-white dark:bg-surface-dark border-b border-slate-200 dark:border-border-dark px-6 py-4 sticky top-0 z-50">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/create-errand" className="p-2 -ml-2 rounded-full hover:bg-slate-100 dark:hover:bg-background-dark transition-colors">
              <span className="material-symbols-outlined">arrow_back</span>
            </Link>
            <h1 className="text-xl font-bold">Errand Details</h1>
          </div>
          <div className="text-sm font-bold text-slate-500">Step 2 of 3</div>
        </div>
      </header>
      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-6">
        <div className="max-w-3xl mx-auto">
          {/* Progress Bar */}
          <div className="flex items-center gap-2 mb-8">
            <div className="h-2 flex-1 bg-primary rounded-full"></div>
            <div className="h-2 flex-1 bg-primary rounded-full"></div>
            <div className="h-2 flex-1 bg-slate-200 dark:bg-border-dark rounded-full"></div>
          </div>
          <div className="mb-10">
            <h2 className="text-3xl font-black mb-2">Tell us more about it</h2>
            <p className="text-slate-500 dark:text-slate-400">Provide clear instructions and locations for your runner.</p>
          </div>
          {/* Form Fields */}
          <div className="space-y-8 mb-12">
            {/* Description */}
            <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl border border-slate-200 dark:border-border-dark shadow-sm">
              <label className="block text-sm font-bold mb-2 uppercase tracking-wider text-slate-600 dark:text-slate-400">What needs to be done?</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full min-h-[120px] p-4 bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-border-dark rounded-xl focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-y placeholder:text-slate-400"
                placeholder="e.g., Pick up my dry cleaning from Downtown Cleaners. The ticket number is #4920. Then drop it off at my apartment."
              ></textarea>
              <div className="flex justify-between mt-2 text-xs text-slate-500">
                <span>Be as specific as possible.</span>
                <span>{description.length}/500</span>
              </div>
            </div>
            {/* Locations */}
            <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl border border-slate-200 dark:border-border-dark shadow-sm relative">
              <div className="absolute left-10 top-16 bottom-16 w-0.5 bg-slate-200 dark:bg-border-dark border-dashed border-l-2"></div>
              {/* Pickup */}
              <div className="flex items-start gap-4 mb-6 relative z-10">
                <div className="size-8 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-1 ring-4 ring-white dark:ring-surface-dark">
                  <span className="material-symbols-outlined text-[18px]">storefront</span>
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-bold mb-1 uppercase tracking-wider text-slate-600 dark:text-slate-400">Pickup Location</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                      <span className="material-symbols-outlined text-[20px]">search</span>
                    </span>
                    <input
                      value={pickupLocation}
                      onChange={(e) => setPickupLocation(e.target.value)}
                      className="w-full h-12 pl-10 pr-4 bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-border-dark rounded-xl focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all placeholder:text-slate-400"
                      placeholder="Search for a store or address..."
                      type="text"
                    />
                  </div>
                </div>
              </div>
              {/* Dropoff */}
              <div className="flex items-start gap-4 relative z-10">
                <div className="size-8 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex items-center justify-center shrink-0 mt-1 ring-4 ring-white dark:ring-surface-dark">
                  <span className="material-symbols-outlined text-[18px]">home</span>
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-bold mb-1 uppercase tracking-wider text-slate-600 dark:text-slate-400">Drop-off Location</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                      <span className="material-symbols-outlined text-[20px]">search</span>
                    </span>
                    <input
                      value={dropoffLocation}
                      onChange={(e) => setDropoffLocation(e.target.value)}
                      className="w-full h-12 pl-10 pr-4 bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-border-dark rounded-xl focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all placeholder:text-slate-400"
                      placeholder="Enter your address..."
                      type="text"
                    />
                  </div>
                  <button className="mt-2 text-sm font-bold text-primary flex items-center gap-1 hover:underline">
                    <span className="material-symbols-outlined text-[16px]">my_location</span> Use current location
                  </button>
                </div>
              </div>
            </div>
            {/* Time Preference */}
            <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl border border-slate-200 dark:border-border-dark shadow-sm">
              <label className="block text-sm font-bold mb-4 uppercase tracking-wider text-slate-600 dark:text-slate-400">When do you need it?</label>
              <div className="grid grid-cols-2 gap-4">
                <button className="p-4 rounded-xl border-2 border-primary bg-primary/5 dark:bg-primary/10 flex flex-col items-center justify-center gap-2 transition-all">
                  <span className="material-symbols-outlined text-[28px] text-primary">bolt</span>
                  <span className="font-bold">ASAP</span>
                  <span className="text-xs text-slate-500">Within 1 hour</span>
                </button>
                <button className="p-4 rounded-xl border-2 border-slate-200 dark:border-border-dark hover:border-primary/30 flex flex-col items-center justify-center gap-2 transition-all">
                  <span className="material-symbols-outlined text-[28px] text-slate-400">calendar_month</span>
                  <span className="font-bold">Schedule</span>
                  <span className="text-xs text-slate-500">Pick a time</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* Footer Actions */}
      <footer className="bg-white dark:bg-surface-dark border-t border-slate-200 dark:border-border-dark p-6 sticky bottom-0">
        <div className="max-w-3xl mx-auto flex justify-between items-center">
          <button className="px-6 py-3 font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors">
            Cancel
          </button>
          <button
            onClick={() => navigate('/create-errand/step3')}
            disabled={!description || !pickupLocation || !dropoffLocation}
            className={`px-8 py-3 rounded-xl font-bold flex items-center gap-2 transition-all ${
              description && pickupLocation && dropoffLocation
                ? 'bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/20 active:scale-95'
                : 'bg-slate-200 dark:bg-border-dark text-slate-400 cursor-not-allowed'
            }`}
          >
            Continue <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
