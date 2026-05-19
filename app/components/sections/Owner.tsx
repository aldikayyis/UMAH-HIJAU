"use client";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Owner() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="owner" ref={ref} style={{ background:"#2e2e24", display:"grid", gridTemplateColumns:"1fr 1fr", minHeight:"560px", overflow:"hidden" }}>
      {/* Photo */}
      <motion.div
        initial={{ opacity:0, x:-60 }} animate={inView?{opacity:1,x:0}:{}}
        transition={{ duration:1, ease:"easeOut" }}
        style={{ position:"relative", minHeight:"420px", overflow:"hidden" }}
      >
        <Image src="/images/owner.jpg" alt="Founder of Umah Hijau" fill style={{ objectFit:"cover", objectPosition:"top center" }} />
        {/* Gold accent */}
        <div style={{ position:"absolute", top:0, left:0, width:"3px", height:"100%", background:"linear-gradient(to bottom, #c9a65a, transparent)" }} />
        {/* Gradient overlay bottom */}
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(to right, rgba(46,46,36,0.2) 0%, transparent 60%)" }} />
      </motion.div>

      {/* Content */}
      <motion.div
        initial={{ opacity:0, x:60 }} animate={inView?{opacity:1,x:0}:{}}
        transition={{ duration:1, ease:"easeOut", delay:0.2 }}
        style={{ padding:"5rem 4rem", display:"flex", flexDirection:"column", justifyContent:"center", background:"#2e2e24" }}
      >
        <div style={{ display:"flex", alignItems:"center", gap:"0.8rem", marginBottom:"1.5rem" }}>
          <div style={{ width:"26px", height:"0.5px", background:"#c9a65a" }} />
          <span style={{ fontSize:"0.64rem", letterSpacing:"0.22em", textTransform:"uppercase", color:"#c9a65a", fontWeight:400 }}>Meet the Founder</span>
        </div>

        <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(2rem,3.5vw,3rem)", fontWeight:300, lineHeight:1.1, color:"#fff" }}>
          Built with passion,<br /><em style={{ fontStyle:"italic", color:"#d4845a" }}>rooted in Bali.</em>
        </h2>

        <p style={{ marginTop:"1.6rem", fontSize:"0.88rem", lineHeight:1.9, color:"rgba(255,255,255,0.52)", maxWidth:"420px" }}>
          Umah Hijau was born from a deep love for Bali&apos;s culture and a desire to share its true spirit
          with the world. After years of living among the rice terraces of Ubud, I built this sanctuary
          not just as a place to stay — but as an experience that stays with you forever.
        </p>
        <p style={{ marginTop:"0.8rem", fontSize:"0.88rem", lineHeight:1.9, color:"rgba(255,255,255,0.52)", maxWidth:"420px" }}>
          Every stone, every beam, every morning breakfast is a reflection of what I believe hospitality
          should feel like: genuine, unhurried, and deeply connected to the land.
        </p>

        {/* Signature */}
        <motion.div
          initial={{ opacity:0, y:20 }} animate={inView?{opacity:1,y:0}:{}} transition={{ delay:0.6 }}
          style={{ marginTop:"2.5rem", paddingTop:"2rem", borderTop:"0.5px solid rgba(255,255,255,0.1)" }}
        >
          <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"1.1rem", fontWeight:300, color:"#fff", fontStyle:"italic" }}>Founder &amp; Host</p>
          <p style={{ fontSize:"0.68rem", letterSpacing:"0.14em", textTransform:"uppercase", color:"rgba(255,255,255,0.38)", marginTop:"0.3rem" }}>Umah Hijau Private Cottages · Ubud, Bali</p>

          {/* Badges */}
          <div style={{ display:"flex", flexWrap:"wrap", gap:"0.5rem", marginTop:"1.2rem" }}>
            {["Ubud Local", "12+ Years", "60+ Countries", "Sustainability Focus"].map(b => (
              <span key={b} style={{ border:"0.5px solid rgba(201,166,90,0.3)", color:"#c9a65a", fontSize:"0.58rem", letterSpacing:"0.12em", textTransform:"uppercase", padding:"0.3rem 0.8rem", fontWeight:400 }}>
                {b}
              </span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
