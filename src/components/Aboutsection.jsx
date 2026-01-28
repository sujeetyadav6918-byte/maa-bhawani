import React from "react";

import BgImg from "../assets/WhatsApp Image2.jpeg";
import imag from "../assets/WhatsApp Image1.jpeg";

const Aboutsection = () => {
  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-50">
      {/* Top banner */}
      <section className="w-full bg-gradient-to-r from-emerald-500 to-cyan-500">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-10 py-10 md:flex-row md:items-center md:py-14 bg-slate-950">
          <div className="md:w-2/3" >
            {/* <p className="text-xs uppercase tracking-[0.3em] text-emerald-100">
              About Us
            </p> */}
            <h1 className="mt-25 text-3xl font-bold md:text-3xl lg:text-3xl">
              13 saal se cold drink supply in your market.
            </h1>
            <p className="mt-4 text-sm md:text-base text-emerald-50/90">
              Hum ek dedicated cold drink distributor hain jo last 13 saal se
              market mein regular, time par aur reliable supply de rahe hain.
              Hamara focus hai kirana stores, restaurants, cafés, wholesalers
              aur events ko fresh stock time se pahunchana.
            </p>
          </div>
          <div className="md:w-2/6" style={{ backgroundImage: `url(${BgImg})`, backgroundSize: "cover",  backgroundPosition: "center",borderRadius:"20px"}}>
            <div className="rounded-2xl bg-white/1 p-4 text-sm text-emerald-50 shadow-lg">
              <h2 className="text-base font-semibold">
                Key Highlights (13+ Years)
              </h2>
              <ul className="mt-2 space-y-2">
                <li>• 200+ regular retail partners</li>
                <li>• 50+ hotels & restaurants ko supply</li>
                <li>• Daily delivery in local market</li>
                <li>• Chilled, fresh & well‑handled stock</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Main content */}
      <main className="mx-auto max-w-6xl px-4 py-10 md:py-14">
        {/* Who we are */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold md:text-3xl">
            Hum kaun hain?
          </h2>
          <p className="text-sm md:text-base text-slate-200 leading-relaxed">
            Hum ek local cold drink supplier hain jo carbonated drinks, juices,
            energy drinks, soda, aur packaged water ka wide range handle karte
            hain. 13 saal se humne apne area mein strong network banaya hai,
            jisse shop owners ko har season mein stable stock milta rahe – chahe
            garmi ki peak ho ya festive time.
          </p>
          <p className="text-sm md:text-base text-slate-200 leading-relaxed">
            Hamari team subah se hi warehouse se loading start karti hai, route
            set karti hai aur har outlet tak chilled stock pahunchati hai.
            Hamari priority simple hai: time par delivery, sahi temperature, aur
            brand ke hisaab se original, genuine product.
          </p>
        </section>

        {/* What we supply */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold md:text-3xl">
            Kya‑kya cold drinks supply karte hain?
          </h2>
          <p className="mt-3 text-sm md:text-base text-slate-200">
            Neeche hamari major categories listed hain jo hum daily basis par
            market mein deliver karte hain.
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5" style={{backgroundImage:`url(${imag})`, backgroundPosition:"cover",backgroundSize:"cover"}}>
              <h3 className="text-base font-semibold text-emerald-400">
                {/* Carbonated Soft Drinks */}
              </h3>
              {/* <p className="mt-2 text-sm text-slate-200">
                Cola, lemon, orange, masala soda types cold drinks, 200ml se
                2L tak ke pack sizes. Seasonal demand ke hisaab se stock plan
                karte hain taaki aapka fridge kabhi khaali na rahe.
              </p> */}
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <h3 className="text-base font-semibold text-emerald-400">
                Carbonated Soft Drinks 
              </h3>
              <p className="mt-2 text-sm text-slate-200">
                  <p className="mt-2 text-sm text-slate-200">
                Cola, lemon, orange, masala soda types cold drinks, 200ml se
                2L tak ke pack sizes. Seasonal demand ke hisaab se stock plan
                karte hain taaki aapka fridge kabhi khaali na rahe.
              </p> 
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5" style={{backgroundImage:`url(${BgImg})`, backgroundPosition:"cover",backgroundSize:"cover"}}>
              {/* <h3 className="text-base font-semibold text-emerald-400">
                Water & Energy Drinks
              </h3>
              <p className="mt-2 text-sm text-slate-200">
                Branded mineral water, soda bottles, aur energy / sports drinks
                jo gyms, hostels aur late‑night shops ke liye high demand mein
                rehte hain.
              </p> */}
            </div>
          </div>
        </section>

        {/* Experience & market presence */}
        <section className="mt-12 grid gap-8 md:grid-cols-[1.7fr,1.3fr]">
          <div>
            <h2 className="text-2xl font-semibold md:text-3xl">
              13 saal ka experience market mein
            </h2>
            <p className="mt-3 text-sm md:text-base text-slate-200 leading-relaxed">
              13 saal ke experience se humne seasonality, demand pattern aur
              customer behavior ko detail mein samjha hai. Garmi ke mahino mein
              kaun sa flavor fast move hota hai, festive season mein kitna
              extra stock rakhna chahiye, aur kaun se area mein kaun sa brand
              strong hai – yeh sab data hum apne daily operations mein use
              karte hain.
            </p>
            <p className="mt-3 text-sm md:text-base text-slate-200 leading-relaxed">
              Is experience ki wajah se hamare retailers ko ek strong support
              milta hai: unko guess work nahi karna padta, hum unko suggest
              karte hain ki kaun se pack size aur mix unke area ke hisaab se
              best chalega. Hamara target long‑term relationship hai, sirf
              single delivery nahi.
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-6 text-sm text-emerald-50">
            <h3 className="text-base font-semibold">
              Market Coverage Snapshot
            </h3>
            <ul className="mt-3 space-y-2">
              <li>• 13+ saal se same market area ko serve kar rahe hain</li>
              <li>• Kirana, supermarket, bakery, café, hotel sab cover</li>
              <li>• Peak summer mein extra trips for urgent refilling</li>
              <li>• Bulk orders ke liye advance planning & booking</li>
            </ul>
          </div>
        </section>

        {/* Why choose us */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold md:text-3xl">
            Humein kyun choose karein?
          </h2>
          <div className="mt-5 grid gap-6 md:grid-cols-3 text-sm text-slate-200">
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <h3 className="text-base font-semibold text-emerald-400">
                Time par delivery
              </h3>
              <p className="mt-2">
                Fixed delivery routes, planned timings, aur urgent requirement
                ke liye possible same‑day adjustments, taaki aapka fridge hamesha
                stocked rahe.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <h3 className="text-base font-semibold text-emerald-400">
                Temperature controlled handling
              </h3>
              <p className="mt-2">
                Hum storage se leke delivery tak cold chain ka dhyan rakhte
                hain jisse customer ko hamesha chilled & fresh drink mile.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <h3 className="text-base font-semibold text-emerald-400">
                Transparent dealing
              </h3>
              <p className="mt-2">
                MRP, schemes, offers aur returns ke case mein clear policy
                follow karte hain, jisse trust build hota hai aur work easy
                ho jata hai.
              </p>
            </div>
          </div>
        </section>

        {/* Contact / supplier details */}
        <section className="mt-12 mb-10 rounded-2xl border border-slate-800 bg-slate-900 p-6 md:p-8">
          <h2 className="text-2xl font-semibold md:text-3xl">
            Supplier details & contact
          </h2>
          <p className="mt-3 text-sm md:text-base text-slate-200">
            Agar aap new shop open kar rahe hain, brand change karna chahte
            hain, ya better supply partner dhoondh rahe hain, toh hamse contact
            kar sakte hain.
          </p>
        </section>
      </main>
    </div>
  );
};

export default Aboutsection;
