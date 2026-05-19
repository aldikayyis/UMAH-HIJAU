import Link from "next/link";
import { Camera, MessageCircle, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-ink pt-22 pb-10 px-14">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
        {/* Brand */}
        <div className="col-span-2 md:col-span-1">
          <Link href="/" className="font-serif text-[1.4rem] font-light tracking-[0.18em] uppercase text-white no-underline block mb-4">
            Umah <span className="text-gold">Hijau</span>
          </Link>
          <p className="text-[0.8rem] text-white/32 leading-[1.75] max-w-[275px]">
            Eight private cottages in Ubud&apos;s jungle heart — a sanctuary for those who seek
            beauty, stillness, and the true spirit of Bali.
          </p>
          <div className="flex gap-3 mt-6">
            {[Camera, Globe, MessageCircle].map((Icon, i) => (
              <div key={i} className="w-8 h-8 border border-white/15 rounded-full flex items-center justify-center
                text-white/38 cursor-pointer hover:border-gold hover:text-gold transition-all">
                <Icon size={14} />
              </div>
            ))}
          </div>
        </div>

        {/* Navigate */}
        <div>
          <h4 className="text-[0.64rem] tracking-[0.2em] uppercase text-white/32 mb-5 font-light">Navigate</h4>
          {["Home", "Our Rooms", "Experiences", "Gallery", "Contact"].map((label) => (
            <Link key={label} href="#" className="block text-[0.8rem] text-white/50 no-underline mb-3 hover:text-gold transition-colors">
              {label}
            </Link>
          ))}
        </div>

        {/* Services */}
        <div>
          <h4 className="text-[0.64rem] tracking-[0.2em] uppercase text-white/32 mb-5 font-light">Services</h4>
          {["Airport Transfer", "Private Chef", "Spa & Wellness", "Weddings", "Events"].map((label) => (
            <Link key={label} href="#" className="block text-[0.8rem] text-white/50 no-underline mb-3 hover:text-gold transition-colors">
              {label}
            </Link>
          ))}
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-[0.64rem] tracking-[0.2em] uppercase text-white/32 mb-5 font-light">Contact</h4>
          {["+62 858 2939 6301", "hello@umahhijau.com", "Jl. Bisma, Ubud, Bali 80571"].map((item) => (
            <p key={item} className="text-[0.8rem] text-white/50 mb-3 leading-[1.5]">{item}</p>
          ))}
        </div>
      </div>

      {/* Bottom */}
      <div className="flex flex-col md:flex-row items-center justify-between pt-7 border-t border-white/7 gap-4">
        <p className="text-[0.68rem] text-white/22 tracking-[0.06em]">
          © 2025 Umah Hijau Private Cottages. All rights reserved.
        </p>
        <div className="flex gap-6">
          {["Privacy", "Terms", "Cookies"].map((label) => (
            <Link key={label} href="#" className="text-[0.68rem] text-white/22 no-underline tracking-[0.08em] hover:text-gold transition-colors">
              {label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
