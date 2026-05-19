"use client";
import Image from "next/image";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ROOMS } from "@/app/lib/data";
import { ArrowRight } from "lucide-react";

export default function Rooms() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const trackRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, startX: 0, scrollLeft: 0 });

  const onMouseDown = (e: React.MouseEvent) => { drag.current = { down:true, startX: e.pageX-(trackRef.current?.offsetLeft??0), scrollLeft: trackRef.current?.scrollLeft??0 }; };
  const onMouseUp   = () => { drag.current.down = false; };
  const onMouseMove = (e: React.MouseEvent) => {
    if (!drag.current.down || !trackRef.current) return;
    e.preventDefault();
    trackRef.current.scrollLeft = drag.current.scrollLeft - (e.pageX - trackRef.current.offsetLeft - drag.current.startX) * 1.5;
  };

  return (
    <section id="rooms" style={{ background:"#1a1a14", paddingTop:"7rem" }}>
      {/* Header */}
      <div ref={ref} style={{ padding:"0 3.5rem 3.5rem", display:"flex", alignItems:"flex-end", justifyContent:"space-between" }}>
        <motion.div initial={{ opacity:0, y:30 }} animate={inView?{opacity:1,y:0}:{}} transition={{ duration:0.9, ease:"easeOut" }}>
          <div style={{ display:"flex", alignItems:"center", gap:"0.8rem", marginBottom:"1.2rem" }}>
            <div style={{ width:"26px", height:"0.5px", background:"#c9a65a" }} />
            <span style={{ fontSize:"0.64rem", letterSpacing:"0.22em", textTransform:"uppercase", color:"#c9a65a", fontWeight:400 }}>Our Spaces</span>
          </div>
          <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(2.2rem,3.5vw,3.2rem)", fontWeight:300, lineHeight:1.1, color:"#fff" }}>
            Eight hideaways,<br /><em style={{ fontStyle:"italic", color:"#d4845a" }}>one paradise.</em>
          </h2>
        </motion.div>
        <motion.button
          initial={{ opacity:0 }} animate={inView?{opacity:1}:{}} transition={{ delay:0.3 }}
          whileHover={{ color:"#c9a65a" }}
          style={{ display:"flex", alignItems:"center", gap:"0.5rem", background:"none", border:"none", cursor:"pointer", color:"rgba(255,255,255,0.38)", fontFamily:"'Jost',sans-serif", fontSize:"0.68rem", letterSpacing:"0.16em", textTransform:"uppercase", fontWeight:400, transition:"color 0.25s" }}
        >
          All Rooms <ArrowRight size={14} />
        </motion.button>
      </div>

      {/* Cards track */}
      <div ref={trackRef} style={{ overflowX:"auto", padding:"0 3.5rem 3.5rem", scrollbarWidth:"none", cursor:"grab", userSelect:"none" }}
        onMouseDown={onMouseDown} onMouseUp={onMouseUp} onMouseLeave={onMouseUp} onMouseMove={onMouseMove}>
        <div style={{ display:"flex", gap:"1.2rem", width:"max-content" }}>
          {ROOMS.map((room, i) => (
            <motion.div key={room.id}
              initial={{ opacity:0, y:40 }} animate={inView?{opacity:1,y:0}:{}}
              transition={{ duration:0.8, ease:"easeOut", delay: 0.1 + i * 0.12 }}
              whileHover={{ y:-6 }}
              style={{ width:"340px", flexShrink:0, overflow:"hidden", cursor:"pointer", background:"#2e2e24" }}
            >
              {/* Image */}
              <div style={{ position:"relative", height:"255px", overflow:"hidden" }} className="group">
                <Image src={room.image} alt={room.name} fill
                  style={{ objectFit:"cover", transition:"transform 0.7s ease" }}
                  className="group-hover:scale-110" />
                <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top,rgba(8,14,8,0.5) 0%,transparent 60%)" }} />
                {room.tag && (
                  <div style={{ position:"absolute", top:"1rem", left:"1rem", background:"rgba(201,166,90,0.14)", border:"0.5px solid rgba(201,166,90,0.4)", color:"#c9a65a", fontSize:"0.58rem", letterSpacing:"0.18em", textTransform:"uppercase", padding:"0.28rem 0.75rem", backdropFilter:"blur(4px)", fontWeight:400 }}>
                    {room.tag}
                  </div>
                )}
              </div>
              {/* Info */}
              <div style={{ padding:"1.4rem 1.6rem 1.6rem", borderTop:"0.5px solid rgba(255,255,255,0.06)" }}>
                <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"1.25rem", fontWeight:300, color:"#fff", marginBottom:"0.4rem" }}>{room.name}</p>
                <div style={{ display:"flex", gap:"1rem", fontSize:"0.7rem", color:"rgba(255,255,255,0.35)", letterSpacing:"0.06em" }}>
                  {room.meta.map(m => <span key={m}>{m}</span>)}
                </div>
                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginTop:"1.1rem", paddingTop:"1rem", borderTop:"0.5px solid rgba(255,255,255,0.06)" }}>
                  <div style={{ display:"flex", alignItems:"baseline", gap:"0.3rem" }}>
                    <span style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"1.6rem", fontWeight:300, color:"#f7f2ea", lineHeight:1 }}>${room.price}</span>
                    <span style={{ fontSize:"0.65rem", color:"rgba(255,255,255,0.3)" }}>/night</span>
                  </div>
                  <motion.button whileHover={{ borderColor:"#c9a65a", color:"#c9a65a" }}
                    style={{ border:"0.5px solid rgba(255,255,255,0.2)", color:"rgba(255,255,255,0.45)", padding:"0.5rem 1.1rem", fontSize:"0.65rem", letterSpacing:"0.14em", textTransform:"uppercase", cursor:"pointer", background:"none", fontFamily:"'Jost',sans-serif", transition:"all 0.25s" }}
                    onClick={() => window.location.href = "/book?room=" + room.id}
                  >
                    Book Now
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
