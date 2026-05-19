"use client";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { STATS } from "@/app/lib/data";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} style={{ display:"grid", gridTemplateColumns:"1fr 1fr", minHeight:"620px" }}
      className="flex flex-col md:grid">

      {/* Image */}
      <motion.div
        initial={{ opacity:0, x:-40 }} animate={inView ? { opacity:1, x:0 } : {}}
        transition={{ duration:1, ease:"easeOut" }}
        style={{ position:"relative", overflow:"hidden", minHeight:"420px" }}
      >
        <div className="group" style={{ position:"relative", width:"100%", height:"100%", minHeight:"420px", overflow:"hidden" }}>
          <Image src="/images/garden-path.jpg" alt="Tropical garden" fill
            style={{ objectFit:"cover", transition:"transform 0.8s ease" }}
            className="group-hover:scale-105" />
        </div>
        {/* Badge */}
        <motion.div
          initial={{ opacity:0, y:20 }} animate={inView ? { opacity:1, y:0 } : {}}
          transition={{ duration:0.8, delay:0.4 }}
          style={{ position:"absolute", bottom:"2rem", right:0, background:"#f7f2ea", padding:"1.5rem 1.8rem", borderLeft:"2px solid #c9a65a", boxShadow:"0 8px 32px rgba(0,0,0,0.14)", zIndex:10, minWidth:"180px" }}
        >
          <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"2.6rem", fontWeight:300, color:"#1a1a14", lineHeight:1 }}>12+</p>
          <p style={{ fontSize:"0.66rem", letterSpacing:"0.16em", textTransform:"uppercase", color:"#4e7352", marginTop:"0.2rem" }}>Years in Ubud</p>
          <p style={{ fontSize:"0.74rem", color:"rgba(26,26,20,0.48)", marginTop:"0.5rem", lineHeight:1.5 }}>Welcoming guests from<br/>over 60 countries since 2012.</p>
        </motion.div>
      </motion.div>

      {/* Copy */}
      <motion.div
        initial={{ opacity:0, x:40 }} animate={inView ? { opacity:1, x:0 } : {}}
        transition={{ duration:1, ease:"easeOut", delay:0.15 }}
        style={{ padding:"5rem 4rem", display:"flex", flexDirection:"column", justifyContent:"center", background:"#f7f2ea" }}
      >
        <div style={{ display:"flex", alignItems:"center", gap:"0.8rem", marginBottom:"1.3rem" }}>
          <div style={{ width:"26px", height:"0.5px", background:"#b86a3c" }} />
          <span style={{ fontSize:"0.64rem", letterSpacing:"0.22em", textTransform:"uppercase", color:"#b86a3c", fontWeight:400 }}>About Umah Hijau</span>
        </div>

        <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(2.2rem,3.5vw,3.2rem)", fontWeight:300, lineHeight:1.1, color:"#1a1a14" }}>
          Every detail tells<br />a <em style={{ fontStyle:"italic", color:"#4e7352" }}>Balinese story.</em>
        </h2>

        <p style={{ marginTop:"1.4rem", fontSize:"0.88rem", lineHeight:1.9, color:"rgba(26,26,20,0.58)", maxWidth:"440px" }}>
          Perched above a river gorge in Ubud&apos;s lush interior, Umah Hijau — &ldquo;Green Home&rdquo; —
          is a collection of eight private cottages handcrafted from reclaimed teak and volcanic stone.
        </p>
        <p style={{ marginTop:"0.7rem", fontSize:"0.88rem", lineHeight:1.9, color:"rgba(26,26,20,0.58)", maxWidth:"440px" }}>
          Each cottage features a private plunge pool, open-air bathroom, and uninterrupted jungle views —
          paired with our farm-to-table breakfast and devoted team of local staff.
        </p>

        {/* Stats */}
        <div style={{ display:"flex", gap:"2.5rem", marginTop:"2.4rem", paddingTop:"2rem", borderTop:"0.5px solid rgba(26,26,20,0.1)" }}>
          {STATS.map((s, i) => (
            <motion.div key={s.label}
              initial={{ opacity:0, y:20 }} animate={inView ? { opacity:1, y:0 } : {}}
              transition={{ duration:0.6, delay: 0.5 + i * 0.1 }}
            >
              <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"2rem", fontWeight:300, color:"#1a1a14", lineHeight:1 }}>{s.value}</p>
              <p style={{ fontSize:"0.66rem", letterSpacing:"0.12em", textTransform:"uppercase", color:"rgba(26,26,20,0.42)", marginTop:"0.2rem" }}>{s.label}</p>
            </motion.div>
          ))}
        </div>

        <motion.button
          whileHover={{ gap:"1.4rem", color:"#b86a3c" }}
          style={{ display:"inline-flex", alignItems:"center", gap:"0.8rem", marginTop:"2rem", background:"none", border:"none", cursor:"pointer", fontFamily:"'Jost',sans-serif", fontSize:"0.72rem", letterSpacing:"0.16em", textTransform:"uppercase", color:"#1a1a14", fontWeight:400, transition:"all 0.25s" }}
        >
          Our Story
          <div style={{ width:"34px", height:"34px", border:"0.5px solid rgba(26,26,20,0.3)", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 10L10 2M10 2H4M10 2V8" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round"/></svg>
          </div>
        </motion.button>
      </motion.div>
    </section>
  );
}
