"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { TESTIMONIALS } from "@/app/lib/data";

const AVATAR_BG: Record<string,string> = {
  sage:  "rgba(78,115,82,0.15)",
  terra: "rgba(184,106,60,0.15)",
  gold:  "rgba(201,166,90,0.15)",
};
const AVATAR_COLOR: Record<string,string> = {
  sage: "#4e7352", terra: "#b86a3c", gold: "#9a7a30",
};

export default function Testimonials() {
  const ref      = useRef(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const inView   = useInView(ref, { once: true, margin: "-80px" });
  const drag     = useRef({ down:false, startX:0, scrollLeft:0 });

  const onMouseDown = (e: React.MouseEvent) => { drag.current = { down:true, startX:e.pageX-(trackRef.current?.offsetLeft??0), scrollLeft:trackRef.current?.scrollLeft??0 }; };
  const onMouseUp   = () => { drag.current.down = false; };
  const onMouseMove = (e: React.MouseEvent) => {
    if (!drag.current.down || !trackRef.current) return;
    e.preventDefault();
    trackRef.current.scrollLeft = drag.current.scrollLeft - (e.pageX - trackRef.current.offsetLeft - drag.current.startX) * 1.5;
  };

  return (
    <section style={{ background:"#f7f2ea", padding:"7rem 3.5rem" }}>
      <div ref={ref}>
        <motion.div initial={{ opacity:0, y:30 }} animate={inView?{opacity:1,y:0}:{}} transition={{ duration:0.9 }}>
          <div style={{ display:"flex", alignItems:"center", gap:"0.8rem", marginBottom:"1.2rem" }}>
            <div style={{ width:"26px", height:"0.5px", background:"#b86a3c" }} />
            <span style={{ fontSize:"0.64rem", letterSpacing:"0.22em", textTransform:"uppercase", color:"#b86a3c" }}>Guest Stories</span>
          </div>
          <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(2.2rem,3.5vw,3.2rem)", fontWeight:300, lineHeight:1.1, color:"#1a1a14" }}>
            What our guests<br /><em style={{ fontStyle:"italic", color:"#4e7352" }}>remember most.</em>
          </h2>
        </motion.div>

        <div ref={trackRef}
          style={{ display:"flex", gap:"1.5rem", marginTop:"3.5rem", overflowX:"auto", scrollbarWidth:"none", cursor:"grab", userSelect:"none" }}
          onMouseDown={onMouseDown} onMouseUp={onMouseUp} onMouseLeave={onMouseUp} onMouseMove={onMouseMove}
        >
          {TESTIMONIALS.map((t, i) => (
            <motion.div key={t.id}
              initial={{ opacity:0, x:40 }} animate={inView?{opacity:1,x:0}:{}}
              transition={{ duration:0.8, delay: i * 0.1 }}
              whileHover={{ y:-4, boxShadow:"0 12px 40px rgba(0,0,0,0.1)", borderColor:"rgba(201,166,90,0.4)" }}
              style={{ minWidth:"355px", flexShrink:0, background:"#fff", border:"0.5px solid rgba(26,26,20,0.08)", padding:"2.2rem", transition:"border-color 0.25s" }}
            >
              <div style={{ display:"flex", gap:"2px", marginBottom:"1.2rem" }}>
                {[...Array(5)].map((_,i) => <span key={i} style={{ color:"#c9a65a", fontSize:"0.78rem" }}>★</span>)}
              </div>
              <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"1.06rem", fontStyle:"italic", fontWeight:300, color:"rgba(26,26,20,0.74)", lineHeight:1.7, marginBottom:"1.5rem" }}>
                &ldquo;{t.text}&rdquo;
              </p>
              <div style={{ display:"flex", alignItems:"center", gap:"0.8rem" }}>
                <div style={{ width:"36px", height:"36px", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"0.72rem", fontWeight:400, flexShrink:0, background:AVATAR_BG[t.color], color:AVATAR_COLOR[t.color], border:`0.5px solid ${AVATAR_COLOR[t.color]}40` }}>
                  {t.initials}
                </div>
                <div>
                  <p style={{ fontSize:"0.82rem", fontWeight:400, color:"#1a1a14" }}>{t.name}</p>
                  <p style={{ fontSize:"0.68rem", color:"rgba(26,26,20,0.38)", letterSpacing:"0.06em" }}>{t.location} · {t.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
