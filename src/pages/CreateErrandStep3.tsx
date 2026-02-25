import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function CreateErrandStep3() {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('card');

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark flex flex-col font-display">
      {/* Navigation */}
      <header className="border-b border-slate-200 dark:border-border-dark bg-white dark:bg-surface-dark px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg text-white">
              <span className="material-symbols-outlined block">bolt</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight">ErrandSwift</h1>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/user-dashboard" className="text-sm font-medium hover:text-primary transition-colors">Dashboard</Link>
            <Link to="#" className="text-sm font-medium hover:text-primary transition-colors">My Errands</Link>
            <Link to="/create-errand" className="text-sm font-medium hover:text-primary transition-colors text-primary border-b-2 border-primary pb-1">Create Errand</Link>
            <Link to="#" className="text-sm font-medium hover:text-primary transition-colors">Support</Link>
          </nav>
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30 overflow-hidden">
              <img alt="User Profile" className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAzRs40IUjgVWphiJLMCMi_vQ_xKmT0frW-HS1G0pFbl4KCKm58wsdvmkhgwcuVBPhljFHbYom8Z1D91J8KKhFB4izvw-tPcx1aybpcEoq0HcUJdf9HZbk-NOBwCBIPqTmrt3Rtuz3ExS1nNfEu4uPQ8X3g49tlbvKDhzHTnOuUHTn0D--dKVh61Wmdx_yeliDy2nbfbCCz4JP6PAg3Lnyn6Eb-anlYKS7BM7MCxrnKzKOpDFZ-Pbq8ibVKbDC8Y1oCrrAJgON3-Pc"/>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8 w-full">
        {/* Progress Bar Section */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex flex-col">
              <span className="text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400 font-bold mb-1">Final Step</span>
              <h2 className="text-2xl font-bold">Payment & Review</h2>
            </div>
            <div className="text-right">
              <span className="text-sm font-medium text-primary">Step 3 of 3: 100% Complete</span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 h-2">
            <div className="bg-primary rounded-full"></div>
            <div className="bg-primary rounded-full"></div>
            <div className="bg-primary rounded-full shadow-[0_0_10px_rgba(242,127,13,0.5)]"></div>
          </div>
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400 flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">verified_user</span>
            All errands are protected by ErrandSwift Guarantee.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Payment & Methods */}
          <div className="lg:col-span-7 space-y-6">
            {/* Payment Methods Section */}
            <section className="bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark rounded-xl p-6">
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">payments</span>
                Choose Payment Method
              </h3>
              <div className="space-y-4">
                {/* Option 1: Saved Card */}
                <label className={`relative flex items-center gap-4 p-4 border-2 rounded-lg cursor-pointer transition-all ${paymentMethod === 'card' ? 'border-primary bg-primary/5' : 'border-slate-200 dark:border-border-dark hover:border-primary/50'}`}>
                  <input
                    type="radio"
                    name="payment"
                    className="text-primary focus:ring-primary h-4 w-4"
                    checked={paymentMethod === 'card'}
                    onChange={() => setPaymentMethod('card')}
                  />
                  <div className="flex-1 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="bg-slate-100 dark:bg-zinc-800 p-2 rounded">
                        <span className="material-symbols-outlined text-slate-600 dark:text-slate-400">credit_card</span>
                      </div>
                      <div>
                        <p className="font-semibold text-sm">Visa ending in 4242</p>
                        <p className="text-xs text-slate-500">Expires 12/26 • Default</p>
                      </div>
                    </div>
                    {paymentMethod === 'card' && <span className="material-symbols-outlined text-primary">check_circle</span>}
                  </div>
                </label>

                {/* Option 2: Wallet */}
                <label className={`relative flex items-center gap-4 p-4 border-2 rounded-lg cursor-pointer transition-all ${paymentMethod === 'wallet' ? 'border-primary bg-primary/5' : 'border-slate-200 dark:border-border-dark hover:border-primary/50'}`}>
                  <input
                    type="radio"
                    name="payment"
                    className="text-primary focus:ring-primary h-4 w-4"
                    checked={paymentMethod === 'wallet'}
                    onChange={() => setPaymentMethod('wallet')}
                  />
                  <div className="flex-1 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="bg-slate-100 dark:bg-zinc-800 p-2 rounded">
                        <span className="material-symbols-outlined text-slate-600 dark:text-slate-400">account_balance_wallet</span>
                      </div>
                      <div>
                        <p className="font-semibold text-sm">ErrandSwift Wallet</p>
                        <p className="text-xs text-slate-500">Balance: $124.50</p>
                      </div>
                    </div>
                    {paymentMethod === 'wallet' && <span className="material-symbols-outlined text-primary">check_circle</span>}
                  </div>
                </label>

                {/* Option 3: Add New */}
                <button className="w-full flex items-center justify-center gap-2 p-4 border border-dashed border-slate-300 dark:border-border-dark hover:border-primary rounded-lg transition-all text-sm font-medium text-slate-600 dark:text-slate-400">
                  <span className="material-symbols-outlined">add_circle</span>
                  Add New Payment Method
                </button>
              </div>
            </section>

            {/* Escrow Trust Note */}
            <div className="bg-primary/10 border border-primary/20 rounded-xl p-6 flex gap-4">
              <span className="material-symbols-outlined text-primary text-3xl shrink-0">lock</span>
              <div>
                <h4 className="font-bold text-primary text-sm mb-1">Escrow Protection Active</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Your payment is held securely in our escrow system. We only release funds to the Runner after you mark the errand as "Completed" and "Satisfactory".
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Summary */}
          <aside className="lg:col-span-5 lg:sticky lg:top-8 space-y-6">
            <div className="bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark rounded-xl overflow-hidden shadow-xl">
              {/* Errand Header Info */}
              <div className="bg-slate-50 dark:bg-zinc-800/50 p-6 border-b border-slate-200 dark:border-border-dark">
                <div className="flex justify-between items-start mb-2">
                  <span className="bg-primary/20 text-primary text-[10px] uppercase font-bold px-2 py-1 rounded">Express Urgency</span>
                  <Link to="/create-errand/step2" className="text-xs text-primary font-bold hover:underline flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">edit</span> Edit Details
                  </Link>
                </div>
                <h3 className="text-lg font-bold">Grocery Delivery</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mt-1 italic">"Pick up 3 bags from Whole Foods Market and deliver to apartment 4B. Include organic eggs."</p>
              </div>

              {/* Locations & Details */}
              <div className="p-6 space-y-5">
                <div className="relative pl-8 space-y-6">
                  {/* Visual Route Line */}
                  <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-dashed border-l-2 border-dashed border-slate-300 dark:border-border-dark"></div>
                  
                  {/* Pickup */}
                  <div className="relative">
                    <span className="absolute -left-8 top-0 material-symbols-outlined text-primary text-xl">location_on</span>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase">Pickup Location</p>
                    <p className="text-sm font-medium">Whole Foods Market, Downtown</p>
                  </div>
                  
                  {/* Dropoff */}
                  <div className="relative">
                    <span className="absolute -left-8 top-0 material-symbols-outlined text-primary text-xl">home</span>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase">Drop-off Location</p>
                    <p className="text-sm font-medium">123 Maple Avenue, Apt 4B</p>
                  </div>
                </div>

                <hr className="border-slate-200 dark:border-border-dark" />

                {/* Pricing Table */}
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500 dark:text-slate-400">Base Fare</span>
                    <span className="font-medium">$10.00</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500 dark:text-slate-400">Distance Fee (3.2 mi)</span>
                    <span className="font-medium">$5.50</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500 dark:text-slate-400">Urgency Surcharge</span>
                    <span className="font-medium">$4.00</span>
                  </div>
                  
                  <div className="pt-3 border-t border-slate-200 dark:border-border-dark flex justify-between items-end">
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Total amount to be held</p>
                      <p className="text-2xl font-bold text-primary">$19.50</p>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 uppercase">Estimated time</span>
                      <p className="text-sm font-bold">~45 mins</p>
                    </div>
                  </div>
                </div>

                {/* Main CTA */}
                <button 
                  onClick={() => navigate('/user-dashboard')}
                  className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-lg shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2 group"
                >
                  Confirm & Post Errand
                  <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </button>
                <p className="text-[11px] text-center text-slate-500 dark:text-slate-400 px-4">
                  By confirming, you agree to ErrandSwift's <a href="#" className="underline">Service Agreement</a> and <a href="#" className="underline">Cancellation Policy</a>.
                </p>
              </div>
            </div>

            {/* Small Map Preview */}
            <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-border-dark h-32 relative">
              <img alt="Map" className="w-full h-full object-cover grayscale opacity-50 dark:opacity-30" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbHxSbIQZk9PFSzgfvnnIvvYipAvVJqTtYu5okijT3KszCJQhA-PJWnUKtZpkWirXFAy1nIsdQErUp5Em9jw81nhK5FEeLzKgPQs-tCULKPtCWprm8kVbA0NL64C-G98CLGMCzFLLXBrY9Z3SVH3cX8cNe2VxrR4Iu7RykdWSkXYrBF36Sp5vNBD9-OuB4WGywHwl0uANgGvr8dwrhB_RILm0zkSjF8LqeOMBBRscA_zEf3RSHIn1-7QH-Bp2DLZNWzR9_hp_jnFc"/>
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <span className="bg-white/90 dark:bg-surface-dark/90 px-3 py-1.5 rounded-full text-xs font-bold shadow-sm flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm text-primary">map</span>
                  View Route Map
                </span>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Footer Space */}
      <footer className="mt-auto py-8 border-t border-slate-200 dark:border-border-dark text-center">
        <p className="text-sm text-slate-500 dark:text-slate-400">© 2024 ErrandSwift Technologies Inc. Secured by 256-bit SSL encryption.</p>
      </footer>
    </div>
  );
}
