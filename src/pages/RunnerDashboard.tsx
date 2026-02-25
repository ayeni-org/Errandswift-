import React from 'react';
import { Link } from 'react-router-dom';

export default function RunnerDashboard() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md px-4 md:px-8 py-3">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2 text-primary">
              <span className="material-symbols-outlined text-3xl font-bold">bolt</span>
              <h2 className="text-xl font-bold tracking-tight hidden md:block">ErrandSwift</h2>
            </div>
            {/* Search */}
            <div className="hidden lg:flex items-center bg-slate-100 dark:bg-surface-dark rounded-xl px-4 py-2 w-64 border border-transparent focus-within:border-primary/50 transition-all">
              <span className="material-symbols-outlined text-slate-400 text-sm">search</span>
              <input className="bg-transparent border-none focus:ring-0 text-sm w-full placeholder:text-slate-500" placeholder="Search errands..." type="text"/>
            </div>
          </div>
          <div className="flex items-center gap-4 md:gap-6">
            {/* Online/Offline Toggle */}
            <div className="flex items-center gap-3 bg-slate-100 dark:bg-surface-dark p-1.5 rounded-full pr-4 border border-slate-200 dark:border-slate-700">
              <label className="relative inline-flex items-center cursor-pointer">
                <input defaultChecked className="sr-only peer" type="checkbox"/>
                <div className="w-11 h-6 bg-slate-300 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
              <span className="text-xs font-bold uppercase tracking-wider text-primary">Online</span>
            </div>
            <button className="relative p-2 text-slate-500 hover:text-primary transition-colors">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-white dark:border-background-dark"></span>
            </button>
            <div className="h-10 w-10 rounded-full border-2 border-primary/20 overflow-hidden">
              <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBc6ryH5OqhBRq_FjabRCD60N5oc1XQG2CGWYZe2ZxXKkFmEuPUFGSIX_csNMLjwMQ4mKDeUdSwhLyLqc2gxK7gFM90wuzHwGRPN0hcqY9BNXrsIsdF6-SasakFO5npzDvEq1OZjBhcqi3MGZ_tIWSMF0H-zCV3q9TRPQTLblhSnEGWIqffgdSX-SdCJXaHUWH8U7Vqcdv4q43LE9RUKaqLqN1nyEeZX09UR_xaKOYEzt3SEaRQ3yxusxcuo4XvBN-G79GuJKyfiiE"/>
            </div>
          </div>
        </div>
      </header>
      <main className="max-w-[1440px] mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1">
        {/* Left Sidebar: Profile & Stats */}
        <aside className="lg:col-span-3 space-y-6">
          {/* Profile Card */}
          <div className="bg-white dark:bg-surface-dark rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-800">
            <div className="text-center mb-6">
              <div className="w-24 h-24 mx-auto rounded-full ring-4 ring-primary/10 mb-4 overflow-hidden relative">
                <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYtm54YNZOlZPvggBfu3KWMhqpA3b48cBFSolO6AKnQk8TFxpE4RMnMSB1goQ5GnxS6zBm2IVRpMiEm6JT7VDbNwBNkiS50pGbgRJbAxOu7HKkHF07tVq82v9Jv6BVSYAMJhd5UP80X0QBowk7A5vjsmLvIM__OnB8MurcsNp6WIhr9wZzMaqp2CNPguN08BxrVnuaA541XYhmcvOCQn5yblxzYrGEUz2PExukE16S6Yi9Y6tl5uyaSOsp1cFs5c1lW0jD_36ZgzU"/>
                <div className="absolute bottom-0 right-0 bg-accent-green w-6 h-6 rounded-full border-4 border-white dark:border-surface-dark"></div>
              </div>
              <h3 className="text-lg font-bold">Alex Rivera</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Pro Runner • San Francisco</p>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
              <div className="text-center">
                <div className="flex items-center justify-center text-primary mb-1">
                  <span className="material-symbols-outlined text-sm fill-1">star</span>
                  <span className="text-sm font-bold ml-1">4.92</span>
                </div>
                <p className="text-[10px] uppercase font-bold text-slate-400">Rating</p>
              </div>
              <div className="text-center">
                <div className="text-accent-green text-sm font-bold mb-1">98%</div>
                <p className="text-[10px] uppercase font-bold text-slate-400">Completion</p>
              </div>
            </div>
          </div>
          {/* Stats Mini Cards */}
          <div className="space-y-3">
            <div className="bg-white dark:bg-surface-dark p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center gap-4">
              <div className="p-3 rounded-lg bg-primary/10 text-primary">
                <span className="material-symbols-outlined">task_alt</span>
              </div>
              <div>
                <p className="text-2xl font-bold">1,248</p>
                <p className="text-xs text-slate-500 uppercase font-semibold">Total Errands</p>
              </div>
            </div>
            <div className="bg-white dark:bg-surface-dark p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center gap-4">
              <div className="p-3 rounded-lg bg-accent-green/10 text-accent-green">
                <span className="material-symbols-outlined">payments</span>
              </div>
              <div>
                <p className="text-2xl font-bold">$12.4k</p>
                <p className="text-xs text-slate-500 uppercase font-semibold">Lifetime Earnings</p>
              </div>
            </div>
          </div>
          {/* Map Snippet */}
          <div className="bg-white dark:bg-surface-dark rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
              <span className="text-xs font-bold uppercase tracking-wider">Nearby Density</span>
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
            </div>
            <div className="h-40 bg-slate-200 dark:bg-slate-900 relative">
              <img className="w-full h-full object-cover opacity-50 grayscale" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMUxc4RFq6tk2mfmZ8OCVF2Xhfd3sQiua2iQeSRfqgamBnbyonvknDq9Ik9WGHZhn8Ga8D-qO53O1YefIqF9ZEiibolMb2p1ATaf3je8b9GdMYHsnJ15Rw9rnBe9irPXF0abYCpudYZEDqzTkC73CZCXVnGj9FOn8GM7kX88PwUwvR0Jd2Wr4Ut0WcgHpn0jf4OKJswV0KNNOWYmr8ypEFl4tFNw3BI8J1S75hNjycmM9DzcI5VlK6s5kslQJPSMq6gNCuRuGSCsA"/>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-primary/20 p-4 rounded-full border border-primary/50">
                  <span className="material-symbols-outlined text-primary scale-150">location_on</span>
                </div>
              </div>
            </div>
          </div>
        </aside>
        {/* Main Content: Earnings & Feed */}
        <div className="lg:col-span-9 space-y-8">
          {/* Earnings Summary Widgets */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-primary text-white rounded-xl p-6 relative overflow-hidden group">
              <div className="relative z-10 flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium opacity-80 mb-1">Daily Earnings</p>
                  <h4 className="text-4xl font-bold">$142.50</h4>
                  <div className="mt-4 flex items-center gap-2 bg-white/20 w-fit px-2 py-1 rounded text-xs font-bold">
                    <span className="material-symbols-outlined text-sm">trending_up</span>
                    12% vs yesterday
                  </div>
                </div>
                <span className="material-symbols-outlined text-5xl opacity-20">today</span>
              </div>
              <div className="absolute -bottom-2 -right-2 text-white/5 select-none transform translate-y-4 group-hover:translate-y-0 transition-transform">
                <span className="material-symbols-outlined text-[120px]">account_balance_wallet</span>
              </div>
            </div>
            <div className="bg-white dark:bg-surface-dark rounded-xl p-6 border border-slate-200 dark:border-slate-800 flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">Weekly Forecast</p>
                <h4 className="text-4xl font-bold">$840.00</h4>
                <div className="mt-4 flex items-center gap-2 text-accent-green text-xs font-bold">
                  <span className="material-symbols-outlined text-sm">check_circle</span>
                  On track for goal
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <div className="flex gap-1 h-12 items-end">
                  <div className="w-2 bg-slate-200 dark:bg-slate-800 rounded-t h-3"></div>
                  <div className="w-2 bg-slate-200 dark:bg-slate-800 rounded-t h-6"></div>
                  <div className="w-2 bg-primary rounded-t h-10"></div>
                  <div className="w-2 bg-primary rounded-t h-8"></div>
                  <div className="w-2 bg-slate-200 dark:bg-slate-800 rounded-t h-4"></div>
                  <div className="w-2 bg-slate-200 dark:bg-slate-800 rounded-t h-2"></div>
                </div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Efficiency</span>
              </div>
            </div>
          </div>
          {/* Available Errands Feed */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-bold">Available Errands</h2>
                <span className="bg-primary/10 text-primary text-xs font-bold px-2.5 py-1 rounded-full border border-primary/20">14 Nearby</span>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 text-xs font-bold bg-slate-100 dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-lg hover:border-primary transition-all">Distance</button>
                <button className="px-4 py-2 text-xs font-bold bg-primary text-white rounded-lg shadow-lg shadow-primary/20">Pay (High-Low)</button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Errand Card 1 */}
              <div className="bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl p-5 hover:border-primary/50 transition-all shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-orange-100 dark:bg-orange-950/30 text-primary rounded-lg">
                      <span className="material-symbols-outlined">shopping_cart</span>
                    </div>
                    <div>
                      <h5 className="font-bold leading-none mb-1">Grocery Delivery</h5>
                      <p className="text-xs text-slate-500">Whole Foods Market • 8 items</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-primary">$18.50</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Est. Earning</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 mb-6 text-sm text-slate-600 dark:text-slate-400 font-medium">
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-sm">near_me</span>
                    0.8 mi away
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-sm">schedule</span>
                    ~25 mins
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button className="w-full py-2.5 text-sm font-bold border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">Reject</button>
                  <button className="w-full py-2.5 text-sm font-bold bg-primary text-white rounded-lg hover:bg-primary/90 transition-shadow shadow-md">Accept</button>
                </div>
              </div>
              {/* Errand Card 2 */}
              <div className="bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl p-5 hover:border-primary/50 transition-all shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-blue-100 dark:bg-blue-950/30 text-blue-500 rounded-lg">
                      <span className="material-symbols-outlined">local_post_office</span>
                    </div>
                    <div>
                      <h5 className="font-bold leading-none mb-1">Package Pickup</h5>
                      <p className="text-xs text-slate-500">UPS Store #1402 • Medium box</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-primary">$12.00</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Est. Earning</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 mb-6 text-sm text-slate-600 dark:text-slate-400 font-medium">
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-sm">near_me</span>
                    2.4 mi away
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-sm">schedule</span>
                    ~15 mins
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button className="w-full py-2.5 text-sm font-bold border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">Reject</button>
                  <button className="w-full py-2.5 text-sm font-bold bg-primary text-white rounded-lg hover:bg-primary/90 transition-shadow shadow-md">Accept</button>
                </div>
              </div>
              {/* Errand Card 3 */}
              <div className="bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl p-5 hover:border-primary/50 transition-all shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-primary text-white text-[10px] px-3 py-1 font-bold rounded-bl-lg">HOT TASK</div>
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-accent-green/10 text-accent-green rounded-lg">
                      <span className="material-symbols-outlined">restaurant</span>
                    </div>
                    <div>
                      <h5 className="font-bold leading-none mb-1">Pharmacy Delivery</h5>
                      <p className="text-xs text-slate-500">Walgreens • 1 Rx Pickup</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-primary">$24.00</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Est. Earning</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 mb-6 text-sm text-slate-600 dark:text-slate-400 font-medium">
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-sm">near_me</span>
                    1.1 mi away
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-sm">schedule</span>
                    ~20 mins
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button className="w-full py-2.5 text-sm font-bold border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">Reject</button>
                  <button className="w-full py-2.5 text-sm font-bold bg-primary text-white rounded-lg hover:bg-primary/90 transition-shadow shadow-md">Accept</button>
                </div>
              </div>
              {/* Errand Card 4 */}
              <div className="bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl p-5 hover:border-primary/50 transition-all shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-purple-100 dark:bg-purple-950/30 text-purple-500 rounded-lg">
                      <span className="material-symbols-outlined">dry_cleaning</span>
                    </div>
                    <div>
                      <h5 className="font-bold leading-none mb-1">Laundry Drop-off</h5>
                      <p className="text-xs text-slate-500">Cleaners Express • 2 Bags</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-primary">$15.75</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Est. Earning</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 mb-6 text-sm text-slate-600 dark:text-slate-400 font-medium">
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-sm">near_me</span>
                    3.7 mi away
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-sm">schedule</span>
                    ~35 mins
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button className="w-full py-2.5 text-sm font-bold border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">Reject</button>
                  <button className="w-full py-2.5 text-sm font-bold bg-primary text-white rounded-lg hover:bg-primary/90 transition-shadow shadow-md">Accept</button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
      {/* Bottom Mobile Nav */}
      <nav className="lg:hidden fixed bottom-0 w-full bg-white dark:bg-surface-dark border-t border-slate-200 dark:border-slate-800 px-6 py-3 flex justify-between items-center z-50">
        <button className="flex flex-col items-center gap-1 text-primary">
          <span className="material-symbols-outlined">dashboard</span>
          <span className="text-[10px] font-bold uppercase">Feed</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400">
          <span className="material-symbols-outlined">history</span>
          <span className="text-[10px] font-bold uppercase">History</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400">
          <span className="material-symbols-outlined">monitoring</span>
          <span className="text-[10px] font-bold uppercase">Stats</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400">
          <span className="material-symbols-outlined">support_agent</span>
          <span className="text-[10px] font-bold uppercase">Help</span>
        </button>
      </nav>
    </div>
  );
}
