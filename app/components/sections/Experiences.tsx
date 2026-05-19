"use client";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { EXPERIENCES } from "@/app/lib/data";

export default function Experiences() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experiences" style={{ background:"#ede5d5", padding:"7rem 3.5rem" }}>
      <div ref={ref}>
        <motion.div initial={{ opacity:0, y:30 }} animate={inView?{opacity:1,y:0}:{}} transition={{ duration:0.9 }}>
          <div style={{ display:"flex", alignItems:"center", gap:"0.8rem", marginBottom:"1.3rem" }}>
            <div style={{ width:"26px", height:"0.5px", background:"#b86a3c" }} />
            <span style={{ fontSize:"0.64rem", letterSpacing:"0.22em", textTransform:"uppercase", color:"#b86a3c", fontWeight:400 }}>Experiences</span>
          </div>
          <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(2.2rem,3.5vw,3.2rem)", fontWeight:300, lineHeight:1.1, color:"#1a1a14" }}>
            Beyond the cottage,<br /><em style={{ fontStyle:"italic", color:"#4e7352" }}>Bali awaits.</em>
          </h2>
        </motion.div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"2px", marginTop:"3.5rem" }}>
          {EXPERIENCES.map((exp, i) => (
            <motion.div key={exp.id}
              initial={{ opacity:0, y:50 }} animate={inView?{opacity:1,y:0}:{}}
              transition={{ duration:0.8, ease:"easeOut", delay: i * 0.12 }}
              style={{ position:"relative", overflow:"hidden", cursor:"pointer" }}
              className="group"
            >
              <div style={{ position:"relative", aspectRatio:"3/4", overflow:"hidden" }}>
                <Image src={exp.image} alt={exp.name} fill
                  style={{ objectFit:"cover", transition:"transform 0.8s ease" }}
                  className="group-hover:scale-110" />
                {/* Dark overlay base */}
                <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top, rgba(8,14,8,0.92) 0%, rgba(8,14,8,0.2) 50%, rgba(8,14,8,0.1) 100%)", transition:"all 0.4s", zIndex:1 }}
                  className="group-hover:opacity-95" />
              </div>

              {/* Text overlay */}
              <div style={{ position:"absolute", inset:0, zIndex:2, display:"flex", flexDirection:"column", justifyContent:"flex-end", padding:"1.6rem" }}>
                {/* Icon */}
                <motion.div
                  initial={{ opacity:0.6 }}
                  whileHover={{ opacity:1 }}
                  style={{ color:"#c9a65a", marginBottom:"0.6rem" }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M3 17l4-8 4 4 4-6 4 10"/>
                  </svg>
                </motion.div>
                <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"1.1rem", fontWeight:300, color:"#fff", lineHeight:1.2, marginBottom:"0.3rem" }}>{exp.name}</p>
                {/* Description slides up on hover */}
                <div style={{ overflow:"hidden", maxHeight:0, transition:"max-height 0.5s ease" }} className="group-hover:max-h-20">
                  <p style={{ fontSize:"0.72rem", color:"rgba(255,255,255,0.5)", lineHeight:1.6, marginTop:"0.4rem" }}>{exp.desc}</p>
                </div>
                {/* Arrow */}
                <motion.div
                  style={{ display:"flex", alignItems:"center", gap:"0.5rem", marginTop:"0.8rem", opacity:0, transform:"translateY(8px)", transition:"all 0.4s" }}
                  className="group-hover:opacity-100 group-hover:translate-y-0"
                >
                  <div style={{ width:"24px", height:"0.5px", background:"#c9a65a" }} />
                  <span style={{ fontSize:"0.62rem", letterSpacing:"0.14em", textTransform:"uppercase", color:"#c9a65a" }}>Explore</span>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
