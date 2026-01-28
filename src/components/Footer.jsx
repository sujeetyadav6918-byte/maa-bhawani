// src/Footer.jsx
export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white " style={{background:"#0d2020", border:"4px solid black"}}>
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Top section */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
          {/* Brand / Left */}
          <div className="space-y-2">
            <h3 className="text-xl font-bold">
              🔱श्रीभवानी कोल्ड ड्रिंक🔱
            </h3>
            <p className="text-sm text-slate-300">
              Private Order System – Easy WhatsApp ordering <br />
              Address:-
              <br />


             <span style={{fontWeight:"1000"}}>SH17 PERMESHWAR KRUPA CABIN RD, <br />
               BHAINDAR E.NEAR RAWAL NAGAR A WING, <br />
               THANE 401101 </span> 
            </p>
          </div>

          {/* Contact / Middle */}
          <div className="space-y-1">
            <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
              Contact
            </h4>
            <p className="text-sm">📍 Mumbai, Maharashtra</p>
            <p className="text-sm">📞 +91 9619045537</p>
            <p className="text-sm">
              💬
              <a
                href="https://wa.me/919619045537"
                target="_blank"
                rel="noreferrer"
                className="ml-1 underline text-emerald-400 hover:text-emerald-300"
              >
                WhatsApp Order
              </a>
            </p>
          </div>

          {/* Hours / Right */}
          <div className="space-y-1">
            <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
              Working Hours
            </h4>
            <p className="text-sm">Mon – Sun</p>
            <p className="text-sm">10:00 AM – 9:00 PM</p>
          </div>
        </div>

        {/* Bottom line */}
        <div className="border-t border-slate-700 mt-6 pt-4 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} Private Order System. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
