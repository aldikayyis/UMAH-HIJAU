"use client";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

export default function Booking() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="booking" ref={ref} style={{ background:"#1a1a14" }}>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr" }}>

        {/* Visual */}
        <motion.div
          initial={{ opacity:0, x:-40 }} animate={inView?{opacity:1,x:0}:{}}
          transition={{ duration:1, ease:"easeOut" }}
          style={{ position:"relative", minHeight:"520px", overflow:"hidden" }}
        >
          <Image src="/images/exterior.jpg" alt="Umah Hijau cottage" fill style={{ objectFit:"cover" }} />
          <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top,rgba(8,14,8,0.82) 0%,rgba(8,14,8,0.1) 65%,transparent 100%)" }} />
          <div style={{ position:"absolute", bottom:"2.5rem", left:"2.5rem", right:"2.5rem", zIndex:2 }}>
            <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"1.35rem", fontStyle:"italic", fontWeight:300, color:"rgba(255,255,255,0.88)", lineHeight:1.5 }}>
              &ldquo;We cancelled our onward flight.<br />We simply didn&apos;t want to leave.&rdquo;
            </p>
            <p style={{ fontSize:"0.62rem", letterSpacing:"0.14em", textTransform:"uppercase", color:"#c9a65a", marginTop:"0.8rem" }}>
              — James &amp; Priya, London · April 2025
            </p>
          </div>
        </motion.div>

        {/* CTA Side */}
        <motion.div
          initial={{ opacity:0, x:40 }} animate={inView?{opacity:1,x:0}:{}}
          transition={{ duration:1, ease:"easeOut", delay:0.2 }}
          style={{ padding:"6rem 5rem", display:"flex", flexDirection:"column", justifyContent:"center", background:"#1a1a14" }}
        >
          <div style={{ display:"flex", alignItems:"center", gap:"0.8rem", marginBottom:"1.5rem" }}>
            <div style={{ width:"26px", height:"0.5px", background:"#c9a65a" }} />
            <span style={{ fontSize:"0.64rem", letterSpacing:"0.22em", textTransform:"uppercase", color:"#c9a65a", fontWeight:400 }}>Reserve Your Stay</span>
          </div>

          <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(2rem,3.5vw,3.2rem)", fontWeight:300, lineHeight:1.1, color:"#fff" }}>
            Begin your<br /><em style={{ fontStyle:"italic", color:"#d4845a" }}>Bali story.</em>
          </h2>

          <p style={{ marginTop:"1.5rem", fontSize:"0.9rem", lineHeight:1.85, color:"rgba(255,255,255,0.48)", maxWidth:"400px" }}>
            Eight private cottages, each one a world of its own. Reserve your hideaway and let our team craft an unforgettable Balinese experience around you.
          </p>

          {/* Quick highlights */}
          <div style={{ display:"flex", flexDirection:"column", gap:"0.9rem", margin:"2.5rem 0" }}>
            {["Farm-to-table breakfast daily, complimentary", "Free cancellation up to 7 days before check-in", "24/7 personal concierge from arrival to departure"].map(item => (
              <div key={item} style={{ display:"flex", alignItems:"center", gap:"0.9rem" }}>
                <div style={{ width:"4px", height:"4px", borderRadius:"50%", background:"#c9a65a", flexShrink:0 }} />
                <span style={{ fontSize:"0.82rem", color:"rgba(255,255,255,0.52)", lineHeight:1.5 }}>{item}</span>
              </div>
            ))}
          </div>

          {/* Pricing teaser */}
          <div style={{ padding:"1.2rem 0", borderTop:"0.5px solid rgba(255,255,255,0.08)", borderBottom:"0.5px solid rgba(255,255,255,0.08)", marginBottom:"2rem", display:"flex", justifyContent:"space-between", alignItems:"baseline" }}>
            <span style={{ fontSize:"0.68rem", letterSpacing:"0.12em", textTransform:"uppercase", color:"rgba(255,255,255,0.35)" }}>Starting from</span>
            <div style={{ textAlign:"right" }}>
              <span style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"2.2rem", fontWeight:300, color:"#fff", lineHeight:1 }}>$240</span>
              <span style={{ fontSize:"0.7rem", color:"rgba(255,255,255,0.35)", marginLeft:"0.3rem" }}>/ night</span>
            </div>
          </div>

          <motion.a
            href="/book"
            whileHover={{ background:"#d4845a", gap:"1.6rem" }}
            style={{ display:"inline-flex", alignItems:"center", gap:"1rem", background:"#b86a3c", color:"#fff", padding:"1.1rem 2.4rem", fontFamily:"'Jost',sans-serif", fontSize:"0.74rem", letterSpacing:"0.18em", textTransform:"uppercase", cursor:"pointer", fontWeight:400, textDecoration:"none", transition:"all 0.3s", width:"fit-content" }}
          >
            Reserve a Cottage <ArrowRight size={16} />
          </motion.a>

          <p style={{ marginTop:"1rem", fontSize:"0.7rem", color:"rgba(255,255,255,0.28)", letterSpacing:"0.06em" }}>
            Usually responds within 2 hours · No payment required to book
          </p>
        </motion.div>
      </div>
    </section>
  );
}
