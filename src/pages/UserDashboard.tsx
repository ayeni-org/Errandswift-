import React from 'react';
import { Link } from 'react-router-dom';

export default function UserDashboard() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Navigation */}
      <header className="flex items-center justify-between border-b border-solid border-border-dark px-6 py-4 bg-background-light dark:bg-background-dark sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-white">
            <span className="material-symbols-outlined">bolt</span>
          </div>
          <h2 className="text-xl font-extrabold tracking-tight">ErrandSwift</h2>
        </div>
        <div className="flex flex-1 justify-center max-w-xl px-8">
          <label className="relative w-full">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <span className="material-symbols-outlined text-[20px]">search</span>
            </span>
            <input className="w-full h-10 pl-10 pr-4 rounded-xl border-none bg-slate-100 dark:bg-surface-dark focus:ring-2 focus:ring-primary/50 placeholder:text-slate-500" placeholder="Search errands or runners..." type="text"/>
          </label>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2 rounded-xl bg-slate-100 dark:bg-surface-dark hover:bg-primary/10 transition-colors">
            <span className="material-symbols-outlined text-[24px]">notifications</span>
          </button>
          <button className="p-2 rounded-xl bg-slate-100 dark:bg-surface-dark hover:bg-primary/10 transition-colors">
            <span className="material-symbols-outlined text-[24px]">chat_bubble</span>
          </button>
          <div className="h-10 w-10 rounded-full border-2 border-primary overflow-hidden">
            <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCfnKyRJ7opdCAAwjYPHk0rRSVv0y3FXNEUbQTKBzLRFND9H4m0Qgl5xRHRUJTp9PBjjcvKZGAwgmPnFjk7FGxCi6IkxVeNoIjgVi7NJBSYlfTcpp5JU06wTxAWTmjBQor4teaPb3tDFQ9fh6q445TzkJqIuQ38WkZuQIgSBx3cMPjFsHpeTiHr6cGjpg5_Yi5KdPLbKY8VEbiXP-els1PBIpBOJ4r0AtvN5Lb83N60JAkaHiT2QuqIVyx1aRppnY4ryNKV5eT7A9c"/>
          </div>
        </div>
      </header>
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar Navigation */}
        <aside className="w-64 border-r border-border-dark flex flex-col p-4 gap-2 bg-background-light dark:bg-background-dark overflow-y-auto">
          <div className="mb-4">
            <Link to="/create-errand" className="w-full py-3 px-4 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-primary/20 transition-all active:scale-95">
              <span className="material-symbols-outlined">add_circle</span>
              New Errand
            </Link>
          </div>
          <nav className="space-y-1">
            <a className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-primary/10 text-primary font-semibold" href="#">
              <span className="material-symbols-outlined">dashboard</span>
              Dashboard
            </a>
            <a className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-surface-dark transition-colors" href="#">
              <span className="material-symbols-outlined">local_shipping</span>
              Active Tracking
            </a>
            <a className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-surface-dark transition-colors" href="#">
              <span className="material-symbols-outlined">history</span>
              Errand History
            </a>
            <a className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-surface-dark transition-colors" href="#">
              <span className="material-symbols-outlined">credit_card</span>
              Payments
            </a>
          </nav>
          <div className="mt-auto pt-4 border-t border-border-dark">
            <p className="px-3 text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Support</p>
            <a className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-surface-dark transition-colors" href="#">
              <span className="material-symbols-outlined">help</span>
              Help Center
            </a>
            <a className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-surface-dark transition-colors" href="#">
              <span className="material-symbols-outlined">settings</span>
              Settings
            </a>
          </div>
        </aside>
        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto bg-slate-50 dark:bg-[#120e0c] p-6 custom-scrollbar">
          <div className="max-w-6xl mx-auto space-y-6">
            {/* Greeting Header */}
            <div className="flex items-end justify-between">
              <div>
                <h1 className="text-3xl font-black tracking-tight">Welcome back, Alex!</h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1">Your grocery delivery is currently <span className="text-primary font-bold">On the Way</span>.</p>
              </div>
              <div className="flex gap-2">
                <span className="flex items-center gap-1 bg-success/20 text-success text-xs font-bold px-2 py-1 rounded-full">
                  <span className="size-2 bg-success rounded-full animate-pulse"></span>
                  SYSTEM ONLINE
                </span>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left: Active Errand & History */}
              <div className="lg:col-span-2 space-y-6">
                {/* Active Errand Card */}
                <section className="bg-white dark:bg-surface-dark rounded-2xl p-6 border border-slate-200 dark:border-border-dark shadow-sm">
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-4">
                      <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                        <span className="material-symbols-outlined text-[32px]">shopping_cart</span>
                      </div>
                      <div>
                        <h3 className="text-lg font-bold">Grocery Pickup from Whole Foods</h3>
                        <p className="text-sm text-slate-500">Order #ER-49201 • ETA: 12 mins</p>
                      </div>
                    </div>
                    <button className="text-primary text-sm font-bold flex items-center gap-1 hover:underline">
                      Details <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                    </button>
                  </div>
                  {/* Progress Stepper */}
                  <div className="relative pt-2 pb-8">
                    <div className="absolute top-6 left-0 w-full h-1 bg-slate-200 dark:bg-border-dark rounded-full">
                      <div className="h-full bg-primary rounded-full" style={{ width: '45%' }}></div>
                    </div>
                    <div className="relative flex justify-between">
                      <div className="flex flex-col items-center gap-2">
                        <div className="z-10 size-8 rounded-full bg-primary flex items-center justify-center text-white ring-4 ring-white dark:ring-surface-dark">
                          <span className="material-symbols-outlined text-[16px]">check</span>
                        </div>
                        <span className="text-xs font-bold text-primary">Accepted</span>
                      </div>
                      <div className="flex flex-col items-center gap-2">
                        <div className="z-10 size-8 rounded-full bg-primary flex items-center justify-center text-white ring-4 ring-white dark:ring-surface-dark">
                          <span className="material-symbols-outlined text-[16px]">directions_run</span>
                        </div>
                        <span className="text-xs font-bold text-primary">On the way</span>
                      </div>
                      <div className="flex flex-col items-center gap-2">
                        <div className="z-10 size-8 rounded-full bg-slate-200 dark:bg-border-dark flex items-center justify-center text-slate-400 dark:text-slate-600 ring-4 ring-white dark:ring-surface-dark">
                          <span className="material-symbols-outlined text-[16px]">inventory_2</span>
                        </div>
                        <span className="text-xs font-bold text-slate-400">Picked up</span>
                      </div>
                      <div className="flex flex-col items-center gap-2">
                        <div className="z-10 size-8 rounded-full bg-slate-200 dark:bg-border-dark flex items-center justify-center text-slate-400 dark:text-slate-600 ring-4 ring-white dark:ring-surface-dark">
                          <span className="material-symbols-outlined text-[16px]">home</span>
                        </div>
                        <span className="text-xs font-bold text-slate-400">Delivered</span>
                      </div>
                    </div>
                  </div>
                  {/* Runner Profile Mini Card */}
                  <div className="mt-4 p-4 rounded-xl bg-slate-50 dark:bg-background-dark/50 border border-slate-200 dark:border-border-dark flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img className="size-10 rounded-full object-cover border border-primary" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBc9n-EzOMWplBdc5--_9w7dtrCumRcAqzPDw15giUydZW9LsM4chjQyorwUWY3_yTI2syQ64Er1VXKSRESXPj2Zv7AENPhsqJXsRx75rj5zNpU4MrXWsT3HHAEctbwnb_tSSuYAnw_xIM57Mfp4YHAjEuBl97VBXFr-dEp7VkLxSlL3wpqoY1xy2N4z71XSPyHnnQlDU5nflojm4jEN7r1HmeXPZ0TfQQfrNj_SieeUSxh3IvSFO3zvFnVVJivJ0H4ge0-mX8M70"/>
                      <div>
                        <p className="text-sm font-bold">Marcus Chen</p>
                        <p className="text-xs text-slate-500">Runner • E-Bike • ⭐ 4.9</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2 bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark rounded-lg hover:text-primary transition-colors">
                        <span className="material-symbols-outlined text-[20px]">call</span>
                      </button>
                      <button className="p-2 bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark rounded-lg hover:text-primary transition-colors">
                        <span className="material-symbols-outlined text-[20px]">chat</span>
                      </button>
                    </div>
                  </div>
                </section>
                {/* Errand History */}
                <section className="bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-border-dark shadow-sm overflow-hidden">
                  <div className="p-6 border-b border-slate-200 dark:border-border-dark flex justify-between items-center">
                    <h3 className="text-lg font-bold">Recent History</h3>
                    <button className="text-xs font-bold text-slate-500 hover:text-primary">View All</button>
                  </div>
                  <div className="divide-y divide-slate-100 dark:divide-border-dark">
                    {/* History Item 1 */}
                    <div className="p-4 hover:bg-slate-50 dark:hover:bg-background-dark/30 transition-colors flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="size-10 rounded-lg bg-slate-100 dark:bg-background-dark flex items-center justify-center text-slate-400">
                          <span className="material-symbols-outlined">restaurant</span>
                        </div>
                        <div>
                          <p className="text-sm font-bold">Dinner from Thai Terrace</p>
                          <p className="text-xs text-slate-500">Oct 24 • Delivered</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="text-sm font-bold">$24.50</span>
                        <div className="flex text-success gap-0.5">
                          <span className="material-symbols-outlined text-[14px] fill-current">star</span>
                          <span className="material-symbols-outlined text-[14px] fill-current">star</span>
                          <span className="material-symbols-outlined text-[14px] fill-current">star</span>
                          <span className="material-symbols-outlined text-[14px] fill-current">star</span>
                          <span className="material-symbols-outlined text-[14px] fill-current">star</span>
                        </div>
                      </div>
                    </div>
                    {/* History Item 2 */}
                    <div className="p-4 hover:bg-slate-50 dark:hover:bg-background-dark/30 transition-colors flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="size-10 rounded-lg bg-slate-100 dark:bg-background-dark flex items-center justify-center text-slate-400">
                          <span className="material-symbols-outlined">medication</span>
                        </div>
                        <div>
                          <p className="text-sm font-bold">CVS Pharmacy Pickup</p>
                          <p className="text-xs text-slate-500">Oct 22 • Delivered</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="text-sm font-bold">$12.00</span>
                        <div className="flex text-success gap-0.5">
                          <span className="material-symbols-outlined text-[14px] fill-current">star</span>
                          <span className="material-symbols-outlined text-[14px] fill-current">star</span>
                          <span className="material-symbols-outlined text-[14px] fill-current">star</span>
                          <span className="material-symbols-outlined text-[14px] fill-current">star</span>
                          <span className="material-symbols-outlined text-[14px] text-slate-300 dark:text-slate-700">star</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
              {/* Right: Map View */}
              <div className="lg:col-span-1">
                <div className="bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-border-dark shadow-sm h-full flex flex-col overflow-hidden min-h-[500px]">
                  <div className="p-4 border-b border-slate-200 dark:border-border-dark flex items-center justify-between">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500">Live Tracker</h3>
                    <button className="size-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                      <span className="material-symbols-outlined text-[20px]">fullscreen</span>
                    </button>
                  </div>
                  <div className="flex-1 relative bg-slate-200 dark:bg-background-dark overflow-hidden">
                    <div className="absolute inset-0 grayscale opacity-40" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCaVpD5SFcQ2L0v-MJuWAeLgZTsnWsDevEHzlEbwqqKFYuHGJPWvMRo4nq_U9JqhCAYRb8g6UwLEC0FW1L9ldIwD4txt3Gtu4f4GvZYTI2yFKGxCltJpTAD5RPz-CX78uLCyYsWWhTP4SUynbpZmvK8fkyqi_UFo34-a0YU6y6bloXXV_b6qXUadBC4U1mht7iEc1ZAGUrLVDywyX_WDCqIYZZquWZGoeI5FcJsEYs3zzcQn41MyaTIK1pI0TYRGb0Mj0tf1wrvM0k')", backgroundSize: 'cover' }}></div>
                    {/* Map Mockup UI */}
                    <div className="absolute inset-0 p-4 flex flex-col">
                      {/* Runner Marker */}
                      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2">
                        <div className="relative">
                          <div className="absolute inset-0 bg-primary rounded-full animate-ping opacity-25"></div>
                          <div className="relative z-10 size-10 rounded-full bg-primary border-4 border-white dark:border-surface-dark flex items-center justify-center text-white shadow-xl">
                            <span className="material-symbols-outlined text-[20px]">pedal_bike</span>
                          </div>
                        </div>
                      </div>
                      {/* Destination Marker */}
                      <div className="absolute top-1/4 right-1/4 -translate-x-1/2 -translate-y-1/2">
                        <div className="size-10 rounded-full bg-slate-900 dark:bg-white flex items-center justify-center text-white dark:text-slate-900 border-4 border-white dark:border-surface-dark shadow-xl">
                          <span className="material-symbols-outlined text-[20px]">home</span>
                        </div>
                      </div>
                      {/* Map Controls */}
                      <div className="mt-auto space-y-2 flex flex-col items-end">
                        <button className="size-10 bg-white dark:bg-surface-dark border border-border-dark rounded-xl flex items-center justify-center shadow-lg">
                          <span className="material-symbols-outlined">add</span>
                        </button>
                        <button className="size-10 bg-white dark:bg-surface-dark border border-border-dark rounded-xl flex items-center justify-center shadow-lg">
                          <span className="material-symbols-outlined">remove</span>
                        </button>
                        <button className="size-10 bg-primary text-white rounded-xl flex items-center justify-center shadow-lg shadow-primary/30">
                          <span className="material-symbols-outlined">my_location</span>
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-slate-50 dark:bg-background-dark/80">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-primary">location_on</span>
                      <div>
                        <p className="text-xs text-slate-500 font-bold uppercase tracking-tight">Delivery Address</p>
                        <p className="text-sm font-semibold truncate">420 Park Avenue, Apt 12B, NY</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Promo Banner */}
            <div className="bg-gradient-to-r from-primary to-[#ff9d3d] rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between text-white shadow-xl shadow-primary/20">
              <div className="mb-4 md:mb-0">
                <h4 className="text-xl font-black italic uppercase tracking-tighter">ErrandSwift Plus</h4>
                <p className="opacity-90 font-medium">Get unlimited zero-fee deliveries for just $9.99/mo.</p>
              </div>
              <button className="px-6 py-2 bg-white text-primary font-bold rounded-xl hover:bg-slate-50 transition-colors shadow-lg">
                Upgrade Now
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
