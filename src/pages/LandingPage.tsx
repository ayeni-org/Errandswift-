import React from 'react';
import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-border-dark bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="bg-primary p-1.5 rounded-lg flex items-center justify-center text-background-dark">
                <span className="material-symbols-outlined text-2xl font-bold">bolt</span>
              </div>
              <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">ErrandSwift</span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a className="text-sm font-medium hover:text-primary transition-colors" href="#how-it-works">How it Works</a>
              <a className="text-sm font-medium hover:text-primary transition-colors" href="#services">Services</a>
              <a className="text-sm font-medium hover:text-primary transition-colors" href="#testimonials">Testimonials</a>
            </nav>
            <div className="flex items-center gap-4">
              <button className="text-sm font-semibold hover:text-primary transition-colors hidden sm:block">Login</button>
              <Link to="/create-errand" className="bg-primary text-background-dark px-5 py-2.5 rounded-lg text-sm font-bold hover:opacity-90 transition-all shadow-lg shadow-primary/20">
                Post an Errand
              </Link>
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-12 pb-20 lg:pt-24 lg:pb-32 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 bg-secondary/10 border border-secondary/20 text-secondary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
                  </span>
                  500+ Runners Online Now
                </div>
                <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] tracking-tight mb-6">
                  Get anything done, <span className="text-primary">instantly.</span>
                </h1>
                <p className="text-lg lg:text-xl text-slate-600 dark:text-slate-400 mb-10 leading-relaxed">
                  Delegate your local errands to our network of trusted runners and reclaim your time. From groceries to package returns, we handle the logistics while you focus on what matters.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/create-errand" className="bg-primary text-background-dark px-8 py-4 rounded-xl text-lg font-bold hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2">
                    Post an Errand <span className="material-symbols-outlined">arrow_forward</span>
                  </Link>
                  <Link to="/runner-dashboard" className="bg-slate-200 dark:bg-surface-dark border border-slate-300 dark:border-border-dark px-8 py-4 rounded-xl text-lg font-bold hover:bg-slate-300 dark:hover:bg-border-dark transition-all flex items-center justify-center gap-2">
                    Become a Runner
                  </Link>
                </div>
                <div className="mt-8 flex items-center gap-4 text-sm text-slate-500">
                  <div className="flex -space-x-2">
                    <img alt="Avatar" className="w-8 h-8 rounded-full border-2 border-background-dark" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCseX3Bo1QebRGbw80ki3ytJTSmZlY4Z7n3xe4xHP-jW3U0OeRkUsvhC78NYI7YyKpzZO8sMRLvY_dCk88fAxNnHvJOTQpYq6Cy8QQLG_nU65kBa3xii15HUe9zgC0sgPArlEC2R1OHyO8xkp7QBht_kFIBc54rW8WwVj0nvht7Qsz0xEgI4uegHsjlSa_QDpHU-vC5_2F-jI22c5o72c-Akj1Kfqyc26PE3R-ZsK80UuL7BW5o7A7u0jOKwYrGfB-D1dq9r6yxgH0"/>
                    <img alt="Avatar" className="w-8 h-8 rounded-full border-2 border-background-dark" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBl-AToEs-LrKa6sr4MwX4NUPFI_OxnaS3DfknjL-1wg9nEUC9aLpI6FF6c5oRM1MycNK71XB62TBSHtYqYSy3H7-JrBHsTQF1x6dqL2_eKWZDz3Y5nLXHgh1M55GuXLS6q9510pI7ZlGhLWaovQps0x-5qrmo41Pf2Q12B2ite8VpATm9KVldZK964Ys9BU2r_KvqATuVTpSBw1UJpJbzy-w3-ZtyfCX0XhFl6eeosEoB1riM5P5xFxmGshPfYAXi_u7FbsDCa-Bc"/>
                    <img alt="Avatar" className="w-8 h-8 rounded-full border-2 border-background-dark" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8h3ruzEbtSzj0WnsIe317gnaU1L6MlYrt_GvvBxcSpyC4s0r4VRvIw8_1HvGnQFNUmDiedQPbw8ZhvKXXpSjEL-TukSsIP-Ju-i62XWXF4AC5yQz5nnRmbwWAD38NnZwZsZy1Qclkb7Tw957shGY5tV0mlh9nwdjqlmi_kDEpHPkqgY0Gbzg79Q9Aa-2PV29WFadvVVurSENDsRnK9QWMPt5vWAwIF7W-tOUMK9PavrktX9yfI0ed92wAfYLwNyWGA50VSiFe60U"/>
                  </div>
                  <span>Joined by <span className="text-slate-900 dark:text-white font-semibold">10,000+</span> happy users</span>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl relative group">
                  <img alt="Hero Image" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfHiZyOpovdW9OCO5uHv-xg5frnZZ1tgpWQfdPSoLKNHhD8xtRJIRLLJ7bx_x8UXDCSzOg7dp7XU1beFLdR_LoL5EJmW01ZbL7tb07OYbDj-mY4EVrlQyGN3irgDrE7911HepHowotWgCC_q-ikRIlFQI4MsHTuqqMjbyAdpVHSDjTaHL3Z1gqADKBrafCzQv4LjavreFsue3bNt53xIMAlRb_Qx8QQ4hrtakGSpATVrr0gWoO84xnvcunVUvcS-N17EWxMkcang8"/>
                  <div className="absolute inset-0 bg-gradient-to-t from-background-dark/60 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="size-10 bg-secondary rounded-full flex items-center justify-center">
                        <span className="material-symbols-outlined text-white">verified_user</span>
                      </div>
                      <div>
                        <p className="text-white font-bold text-sm">Runner Verified</p>
                        <p className="text-white/70 text-xs">James picked up your order 2m ago</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl -z-10"></div>
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-secondary/20 rounded-full blur-3xl -z-10"></div>
              </div>
            </div>
          </div>
        </section>
        {/* Stats Section */}
        <section className="border-y border-slate-200 dark:border-border-dark bg-slate-50 dark:bg-surface-dark/50">
          <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <p className="text-3xl font-extrabold text-primary mb-1">10k+</p>
                <p className="text-sm font-medium text-slate-500">Errands Completed</p>
              </div>
              <div>
                <p className="text-3xl font-extrabold text-primary mb-1">15min</p>
                <p className="text-sm font-medium text-slate-500">Avg. Response Time</p>
              </div>
              <div>
                <p className="text-3xl font-extrabold text-primary mb-1">4.9/5</p>
                <p className="text-sm font-medium text-slate-500">User Satisfaction</p>
              </div>
              <div>
                <p className="text-3xl font-extrabold text-primary mb-1">10+</p>
                <p className="text-sm font-medium text-slate-500">Major Cities</p>
              </div>
            </div>
          </div>
        </section>
        {/* How it Works */}
        <section className="py-24" id="how-it-works">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-secondary font-bold tracking-widest text-sm uppercase mb-3">Seamless Process</h2>
              <h3 className="text-4xl font-extrabold mb-6">Reclaim your time in 3 easy steps</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">We've designed ErrandSwift to be as intuitive as sending a text. Here's how you can start delegating today.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {/* Step 1 */}
              <div className="bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark p-8 rounded-2xl relative overflow-hidden group hover:border-primary/50 transition-colors">
                <div className="size-14 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-background-dark transition-all duration-300">
                  <span className="material-symbols-outlined text-3xl">edit_note</span>
                </div>
                <h4 className="text-xl font-bold mb-4">1. Post Your Errand</h4>
                <p className="text-slate-600 dark:text-slate-400">Simply describe what you need done, set your budget, and post it to our marketplace in under 60 seconds.</p>
                <div className="absolute top-4 right-6 text-slate-100 dark:text-slate-800/50 text-7xl font-black -z-10 select-none">01</div>
              </div>
              {/* Step 2 */}
              <div className="bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark p-8 rounded-2xl relative overflow-hidden group hover:border-primary/50 transition-colors">
                <div className="size-14 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary mb-6 group-hover:bg-secondary group-hover:text-background-dark transition-all duration-300">
                  <span className="material-symbols-outlined text-3xl">handshake</span>
                </div>
                <h4 className="text-xl font-bold mb-4">2. Get Matched</h4>
                <p className="text-slate-600 dark:text-slate-400">Our algorithm connects you with a verified local runner who is already nearby and ready to help.</p>
                <div className="absolute top-4 right-6 text-slate-100 dark:text-slate-800/50 text-7xl font-black -z-10 select-none">02</div>
              </div>
              {/* Step 3 */}
              <div className="bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark p-8 rounded-2xl relative overflow-hidden group hover:border-primary/50 transition-colors">
                <div className="size-14 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-background-dark transition-all duration-300">
                  <span className="material-symbols-outlined text-3xl">task_alt</span>
                </div>
                <h4 className="text-xl font-bold mb-4">3. Relax & Done</h4>
                <p className="text-slate-600 dark:text-slate-400">Track your runner in real-time. Once the task is completed to your satisfaction, release the payment.</p>
                <div className="absolute top-4 right-6 text-slate-100 dark:text-slate-800/50 text-7xl font-black -z-10 select-none">03</div>
              </div>
            </div>
          </div>
        </section>
        {/* Popular Services */}
        <section className="py-24 bg-slate-50 dark:bg-surface-dark/30" id="services">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div className="max-w-xl">
                <h2 className="text-primary font-bold tracking-widest text-sm uppercase mb-3">Our Services</h2>
                <h3 className="text-4xl font-extrabold mb-0">What can we do for you?</h3>
              </div>
              <button className="text-primary font-bold flex items-center gap-2 hover:gap-3 transition-all">
                View all services <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {/* Card 1 */}
              <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl cursor-pointer">
                <img alt="Grocery Purchase" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDA5qcmSkG3OEoh9GP8HqVOjC6e9_HSwTZikhqgtykQs6M9-po-SdzJj08l0JRP37hLz7HYY1HScF9Yx25d5rSipsCdbMJ1KmtwbJpOkQg3p4unGFEcSezPik59my1U0q88uUBtCsse0JcKkXAO_ODRd5T5IcHkNFPEBqLxUa8LZUbHbndmI5TH7mwNQRdeFajiIpjy_hUhUU0ADVU9MvuNqeRMyb79nImcphoxxOdMprrIwG2wd3fHUVDy9rbdZjIagnPjolYfDf4"/>
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                <div className="absolute bottom-0 left-0 p-8">
                  <div className="mb-3 size-10 bg-white/20 backdrop-blur-md rounded-lg flex items-center justify-center text-white">
                    <span className="material-symbols-outlined">shopping_basket</span>
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-2">Market Purchase</h4>
                  <p className="text-white/70 text-sm">Groceries, pharmacy runs, or last-minute gifts delivered to your door.</p>
                </div>
              </div>
              {/* Card 2 */}
              <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl cursor-pointer">
                <img alt="Package Pickup" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVwR4FGVbqzyhEepGl2uNLIokB_8yl-FX6IaeiALfC38t6CXmmUKziLSWiL0FGhz_9GDoXZ7cXOc9URAFV1yVhVw1uGtidrEZGcLfMo4yWaK9HiYmcvnoQHd5-H1MezRXRaaBlxwlIBy-3LwxghFwLjb69f7da0cb6XtbbsJhcuHjM1iFri6qjQTA2Xr2Yb0Ll5GwWWWruNgB_j5GReJiahcQoTqiOVlPC_UkiFaJayjNbMMiXZFMrycncGn3laEt8eG0i_RBZZ_c"/>
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                <div className="absolute bottom-0 left-0 p-8">
                  <div className="mb-3 size-10 bg-white/20 backdrop-blur-md rounded-lg flex items-center justify-center text-white">
                    <span className="material-symbols-outlined">package_2</span>
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-2">Package Pickup</h4>
                  <p className="text-white/70 text-sm">Post office runs, retail returns, or picking up that Facebook Marketplace find.</p>
                </div>
              </div>
              {/* Card 3 */}
              <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl cursor-pointer">
                <img alt="Custom Tasks" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWGZO68DlCmFErt04ohu9MJI42iB4z53uYdGooU7v_KCJt4s7XNkHUXFJ4-cykWgT4Ge7z1l5-Y4C14GF-G7YKyFa4i1we_FkNncxonvF_tHSvVES7LXLiyfOgUZacI5-heNEIlALibXDiZYfs5aZkGyZdv6go2ayXKeFcaXhu79kmBX3_TMlqqM9NiPzivf02kHjqoWXieEa54pVce9eTvCj16kYWa0_jjPV5TZuZqKkyI56jidLQXp1-ZbbvW2CnLzjR6jfmnUg"/>
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                <div className="absolute bottom-0 left-0 p-8">
                  <div className="mb-3 size-10 bg-white/20 backdrop-blur-md rounded-lg flex items-center justify-center text-white">
                    <span className="material-symbols-outlined">construction</span>
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-2">Custom Tasks</h4>
                  <p className="text-white/70 text-sm">Waiting in line, flower delivery, document dropping, or anything else you need.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Testimonials */}
        <section className="py-24 overflow-hidden" id="testimonials">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h3 className="text-4xl font-extrabold mb-6 tracking-tight">Trusted by your community</h3>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Testimonial 1 */}
              <div className="bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark p-8 rounded-2xl shadow-sm">
                <div className="flex gap-1 text-primary mb-4">
                  <span className="material-symbols-outlined fill-1">star</span>
                  <span className="material-symbols-outlined fill-1">star</span>
                  <span className="material-symbols-outlined fill-1">star</span>
                  <span className="material-symbols-outlined fill-1">star</span>
                  <span className="material-symbols-outlined fill-1">star</span>
                </div>
                <p className="text-slate-600 dark:text-slate-300 mb-8 italic">"I was swamped with work and needed a prescription picked up. ErrandSwift had someone at the pharmacy within 10 minutes. A total life-saver!"</p>
                <div className="flex items-center gap-4">
                  <img alt="User" className="size-12 rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJRT9ay71CoMdONtgWNdGT3vcTNFSFIEunT9QV6STDH_ZR_59p2BH9welnrJXP_OR-Ijfuvduhq_IPYg4FR6pakB5KBX6mkC6Vwr6pnhrMgZGxiXUw7RabfT9Clgi-_zPt4h7Fq8JEX9IEmn52uTl65zqcu_RJ0kZ3c4zr80JqeeQmyQiAl-3myFAKkH-gN0a0cPdedv4EU644fYucsVvqVtOSRG3eGwBfBJsa-gP8E_Peo_Psr0GYnnCpDSBHjb1uyYjTg-qkqVk"/>
                  <div>
                    <h5 className="font-bold">Sarah Jenkins</h5>
                    <p className="text-xs text-slate-500">Marketing Executive</p>
                  </div>
                </div>
              </div>
              {/* Testimonial 2 */}
              <div className="bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark p-8 rounded-2xl shadow-sm">
                <div className="flex gap-1 text-primary mb-4">
                  <span className="material-symbols-outlined fill-1">star</span>
                  <span className="material-symbols-outlined fill-1">star</span>
                  <span className="material-symbols-outlined fill-1">star</span>
                  <span className="material-symbols-outlined fill-1">star</span>
                  <span className="material-symbols-outlined fill-1">star</span>
                </div>
                <p className="text-slate-600 dark:text-slate-300 mb-8 italic">"As a busy parent, sometimes you just can't leave the house. Having a trusted runner to grab milk and diapers saved our afternoon."</p>
                <div className="flex items-center gap-4">
                  <img alt="User" className="size-12 rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCl2TsXDKN7YYaSdTTi7eeqckhLKhYD37iEUxx4GgOnUF_jVSd-ZuaK_7fteAkxV8zrdFdPFH9p8en2FJ5nL58T9JrY3wJKDgVFYTR10mE67s1Ilj60S95nn9dx2nRSMSNM6hARttEh7K5fMb8nBR1A6BpzLm1TOMhKjL7-lh7GQdCNdnBcy_qI9b1S5AwJS9vadeJRHqoaKmZZQC0wrBIDppz-SdM9iCoNV9SAWpP6pDUoisdi0IiWyjeRE6n8hw5SVce4MXkGme0"/>
                  <div>
                    <h5 className="font-bold">David Chen</h5>
                    <p className="text-xs text-slate-500">Full-time Dad</p>
                  </div>
                </div>
              </div>
              {/* Testimonial 3 */}
              <div className="bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark p-8 rounded-2xl shadow-sm">
                <div className="flex gap-1 text-primary mb-4">
                  <span className="material-symbols-outlined fill-1">star</span>
                  <span className="material-symbols-outlined fill-1">star</span>
                  <span className="material-symbols-outlined fill-1">star</span>
                  <span className="material-symbols-outlined fill-1">star</span>
                  <span className="material-symbols-outlined fill-1">star</span>
                </div>
                <p className="text-slate-600 dark:text-slate-300 mb-8 italic">"The real-time tracking is what sold me. I knew exactly where my package was every step of the way. Reliable and affordable."</p>
                <div className="flex items-center gap-4">
                  <img alt="User" className="size-12 rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsrk3a9GrcN2DD-dyXixlKcGAbgGMFuXGSG6rFRX6Jr0vAl4bvuvJKtEXEkwoPTnH2ginyxu14k77DXV66NNBe399xThRmFHu8IkGK6w20sXrYjsdlaqGuVIj-0i1sueCf-a2xlDAQpmKLMDPTp8nNxIMKhxS5BmmvAjJUkMdKVCwSizkl5qLHYRP3hp8ksniRh9dfA23VewXVYfIYxNB2m8yz0CZm359JeGd_ab-m7UIIUoHfWy0vUzckR6UEFWFpmPf7Xq2ROlY"/>
                  <div>
                    <h5 className="font-bold">Michelle Gomez</h5>
                    <p className="text-xs text-slate-500">Freelance Designer</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* CTA Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-primary rounded-[2rem] p-12 lg:p-20 text-center relative overflow-hidden">
              <div className="relative z-10">
                <h2 className="text-4xl lg:text-6xl font-black text-background-dark mb-6 tracking-tight">Ready to clear your to-do list?</h2>
                <p className="text-lg lg:text-xl text-background-dark/80 mb-10 max-w-2xl mx-auto font-medium">Join thousands of others who have reclaimed their time. Post your first errand now and get $10 off.</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/create-errand" className="bg-background-dark text-white px-10 py-4 rounded-xl text-lg font-bold hover:scale-105 transition-transform shadow-xl">
                    Post Your First Errand
                  </Link>
                  <button className="bg-transparent border-2 border-background-dark text-background-dark px-10 py-4 rounded-xl text-lg font-bold hover:bg-background-dark/10 transition-colors">
                    Learn More
                  </button>
                </div>
              </div>
              <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 size-96 bg-white/10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 size-96 bg-secondary/20 rounded-full blur-3xl"></div>
            </div>
          </div>
        </section>
      </main>
      {/* Footer */}
      <footer className="bg-slate-50 dark:bg-surface-dark py-16 border-t border-slate-200 dark:border-border-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-primary p-1 rounded flex items-center justify-center text-background-dark">
                  <span className="material-symbols-outlined text-xl font-bold">bolt</span>
                </div>
                <span className="text-xl font-extrabold tracking-tight">ErrandSwift</span>
              </div>
              <p className="text-slate-500 max-w-sm mb-8">Empowering local communities by connecting people who need help with verified neighbors who are ready to assist.</p>
              <div className="flex gap-4">
                <a className="size-10 rounded-full border border-slate-300 dark:border-border-dark flex items-center justify-center hover:bg-primary transition-colors hover:border-primary group" href="#">
                  <span className="material-symbols-outlined text-slate-600 dark:text-slate-400 group-hover:text-background-dark">share</span>
                </a>
                <a className="size-10 rounded-full border border-slate-300 dark:border-border-dark flex items-center justify-center hover:bg-primary transition-colors hover:border-primary group" href="#">
                  <span className="material-symbols-outlined text-slate-600 dark:text-slate-400 group-hover:text-background-dark">language</span>
                </a>
                <a className="size-10 rounded-full border border-slate-300 dark:border-border-dark flex items-center justify-center hover:bg-primary transition-colors hover:border-primary group" href="#">
                  <span className="material-symbols-outlined text-slate-600 dark:text-slate-400 group-hover:text-background-dark">mail</span>
                </a>
              </div>
            </div>
            <div>
              <h6 className="font-bold mb-6">Company</h6>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><a className="hover:text-primary transition-colors" href="#">About Us</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Careers</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Press</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Trust & Safety</a></li>
              </ul>
            </div>
            <div>
              <h6 className="font-bold mb-6">Resources</h6>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><a className="hover:text-primary transition-colors" href="#">Help Center</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Become a Runner</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Terms of Service</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-200 dark:border-border-dark flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
            <p>© 2024 ErrandSwift Technologies Inc. All rights reserved.</p>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary text-sm">public</span>
              <span>Available in 50+ Cities worldwide</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
