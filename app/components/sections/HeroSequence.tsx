"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import { TOTAL_FRAMES, getFramePath } from "@/app/lib/data";

const S = {
  eyebrow:   { display:"flex", alignItems:"center", gap:"0.9rem", marginBottom:"1.5rem" },
  eyebrLine: { width:"34px", height:"0.5px", background:"#c9a65a", flexShrink:0 } as React.CSSProperties,
  eyebrText: { fontSize:"0.65rem", letterSpacing:"0.22em", textTransform:"uppercase" as const, color:"#c9a65a", fontWeight:400 },
  title:     { fontFamily:"'Cormorant Garamond',Georgia,serif", fontWeight:300, lineHeight:0.96, color:"#fff" },
  desc:      { marginTop:"1.8rem", fontSize:"0.88rem", lineHeight:1.8, color:"rgba(255,255,255,0.5)", maxWidth:"430px" },
  btnCTA:    { background:"#b86a3c", color:"#fff", border:"none", padding:"1rem 2.5rem", fontFamily:"'Jost',sans-serif", fontSize:"0.72rem", letterSpacing:"0.18em", textTransform:"uppercase" as const, cursor:"pointer", fontWeight:400 },
  btnPlay:   { display:"flex", alignItems:"center", gap:"0.9rem", background:"none", border:"none", cursor:"pointer", color:"rgba(255,255,255,0.6)", fontFamily:"'Jost',sans-serif", fontSize:"0.72rem", letterSpacing:"0.14em", textTransform:"uppercase" as const, fontWeight:400 },
};

export default function HeroSequence() {
  const canvasRef     = useRef<HTMLCanvasElement>(null);
  const wrapperRef    = useRef<HTMLDivElement>(null);
  const imagesRef     = useRef<HTMLImageElement[]>([]);
  const currentIdx    = useRef(0);

  const [loaded,    setLoaded]    = useState(0);
  const [ready,     setReady]     = useState(false);
  const [progress,  setProgress]  = useState(0);
  const [activeDot, setActiveDot] = useState(0);
  const [showHint,  setShowHint]  = useState(true);

  const drawFrame = useCallback((idx: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const img = imagesRef.current[idx];
    if (!ctx || !img?.complete || !img.naturalWidth) return;
    const { width: cw, height: ch } = canvas;
    const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
    const dw = img.naturalWidth * scale, dh = img.naturalHeight * scale;
    ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
  }, []);

  const resizeCanvas = useCallback(() => {
    const c = canvasRef.current;
    if (!c) return;
    c.width = window.innerWidth;
    c.height = window.innerHeight;
    drawFrame(currentIdx.current);
  }, [drawFrame]);

  const onScroll = useCallback(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper || !ready) return;
    const scrolled  = -wrapper.getBoundingClientRect().top;
    const maxScroll = wrapper.offsetHeight - window.innerHeight;
    const prog      = Math.max(0, Math.min(1, scrolled / maxScroll));
    setProgress(prog);
    setShowHint(scrolled < 60);
    setActiveDot(Math.min(4, Math.floor(prog * 5)));
    const target = Math.min(TOTAL_FRAMES - 1, Math.floor(prog * TOTAL_FRAMES));
    if (target !== currentIdx.current) {
      currentIdx.current = target;
      drawFrame(target);
    }
  }, [ready, drawFrame]);

  useEffect(() => {
    imagesRef.current = new Array(TOTAL_FRAMES);
    let count = 0;
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new window.Image();
      img.onload = () => {
        count++;
        setLoaded(count);
        if (i === 0) { resizeCanvas(); drawFrame(0); }
        if (count === TOTAL_FRAMES) setReady(true);
      };
      img.onerror = () => { count++; setLoaded(count); };
      img.src = getFramePath(i);
      imagesRef.current[i] = img;
    }
  }, [resizeCanvas, drawFrame]);

  useEffect(() => {
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", resizeCanvas);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", resizeCanvas); };
  }, [onScroll, resizeCanvas]);

  const pct = Math.round((loaded / TOTAL_FRAMES) * 100);

  return (
    <div ref={wrapperRef} style={{ position:"relative", height:"250vh" }}>

      {/* Loading */}
      {!ready && (
        <div style={{ position:"fixed", inset:0, zIndex:9000, background:"#080e08", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:"1.5rem" }}>
          <p style={{ fontFamily:"'Cormorant Garamond',Georgia,serif", fontSize:"1.6rem", fontWeight:300, letterSpacing:"0.22em", textTransform:"uppercase", color:"rgba(255,255,255,0.7)" }}>
            Umah <span style={{ color:"#c9a65a" }}>Hijau</span>
          </p>
          <div style={{ width:"180px", height:"0.5px", background:"rgba(255,255,255,0.1)" }}>
            <div style={{ height:"100%", background:"#c9a65a", width:`${pct}%`, transition:"width 0.1s linear" }} />
          </div>
          <p style={{ fontSize:"0.65rem", letterSpacing:"0.2em", textTransform:"uppercase", color:"rgba(255,255,255,0.35)" }}>{pct}%</p>
        </div>
      )}

      {/* Sticky */}
      <div style={{ position:"sticky", top:0, width:"100%", height:"100vh", overflow:"hidden" }}>
        <canvas ref={canvasRef} style={{ position:"absolute", inset:0, width:"100%", height:"100%" }} />

        {/* Overlays */}
        <div style={{ position:"absolute", inset:0, zIndex:1, pointerEvents:"none", background:"linear-gradient(to top,rgba(8,14,8,0.82) 0%,rgba(8,14,8,0.22) 50%,rgba(8,14,8,0.28) 100%)" }} />
        <div style={{ position:"absolute", inset:0, zIndex:1, pointerEvents:"none", background:"linear-gradient(to right,rgba(8,14,8,0.5) 0%,transparent 55%)" }} />

        {/* Content */}
        <div style={{ position:"absolute", bottom:"5rem", left:0, right:0, zIndex:10, padding:"0 3.5rem", display:"flex", alignItems:"flex-end", justifyContent:"space-between", gap:"3rem" }}>

          <div style={{ maxWidth:"660px" }}>
            <div style={{ ...S.eyebrow, opacity:ready?1:0, animation:ready?"riseIn 1s ease forwards 0.3s":"none" }}>
              <div style={S.eyebrLine} />
              <span style={S.eyebrText}>Private Cottages · Ubud, Bali</span>
            </div>

            <h1 style={{ ...S.title, fontSize:"clamp(3.4rem,7vw,6.8rem)", opacity:ready?1:0, animation:ready?"riseIn 1.1s ease forwards 0.5s":"none" }}>
              A Few Clicks<br />Away Leads<br />
              <em style={{ fontStyle:"italic", color:"rgba(255,255,255,0.72)", display:"block" }}>to Paradise.</em>
            </h1>

            <p style={{ ...S.desc, opacity:ready?1:0, animation:ready?"riseIn 1s ease forwards 0.65s":"none" }}>
              Eight private cottages set within a 1.2-hectare jungle estate in Ubud —
              a sanctuary for those who seek stillness, beauty, and the real Bali.
            </p>

            <div style={{ display:"flex", alignItems:"center", gap:"1.6rem", marginTop:"2.5rem", opacity:ready?1:0, animation:ready?"riseIn 1s ease forwards 0.8s":"none" }}>
              <button
                style={S.btnCTA}
                onClick={() => document.querySelector("#booking")?.scrollIntoView({ behavior:"smooth" })}
                onMouseEnter={e => (e.currentTarget.style.background = "#d4845a")}
                onMouseLeave={e => (e.currentTarget.style.background = "#b86a3c")}
              >
                Check Availability
              </button>

              <button style={S.btnPlay}
                onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}
              >
                <div style={{ width:"46px", height:"46px", border:"0.5px solid rgba(255,255,255,0.4)", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                  <svg width="11" height="13" viewBox="0 0 11 13" fill="none"><path d="M1 1.5L10 6.5L1 11.5V1.5Z" fill="currentColor"/></svg>
                </div>
                Watch the Property
              </button>
            </div>
          </div>

          {/* Dots */}
          <div style={{ display:"flex", flexDirection:"column", gap:"6px", opacity:ready?1:0, animation:ready?"riseIn 1s ease forwards 1s":"none" }}>
            {[0,1,2,3,4].map(i => (
              <div key={i} style={{ width:"4px", borderRadius:"2px", background: i===activeDot ? "#c9a65a" : "rgba(255,255,255,0.28)", height: i===activeDot ? "20px" : "4px", transition:"all 0.3s" }} />
            ))}
          </div>
        </div>

        {/* Progress bar */}
        <div style={{ position:"absolute", right:"3.5rem", top:"50%", transform:"translateY(-50%)", zIndex:10, display:"flex", flexDirection:"column", alignItems:"center", gap:"0.5rem", opacity:ready?1:0, animation:ready?"riseIn 1s ease forwards 1.2s":"none" }}>
          <span style={{ fontSize:"0.58rem", letterSpacing:"0.18em", textTransform:"uppercase", color:"rgba(255,255,255,0.35)", writingMode:"vertical-rl" as const }}>Scroll</span>
          <div style={{ width:"0.5px", height:"80px", background:"rgba(255,255,255,0.15)", position:"relative" }}>
            <div style={{ position:"absolute", top:0, left:0, width:"100%", background:"#c9a65a", height:`${progress*100}%`, transition:"height 0.08s linear" }} />
          </div>
        </div>

        {/* Scroll hint */}
        {showHint && ready && (
          <div style={{ position:"absolute", bottom:"2.5rem", left:"50%", transform:"translateX(-50%)", zIndex:10, display:"flex", flexDirection:"column", alignItems:"center", gap:"0.5rem", cursor:"pointer" }}>
            <div style={{ width:"0.5px", height:"50px", background:"linear-gradient(to bottom,#c9a65a,transparent)", animation:"scrollPulse 2s ease-in-out infinite" }} />
            <span style={{ fontSize:"0.6rem", letterSpacing:"0.24em", textTransform:"uppercase", color:"rgba(255,255,255,0.38)" }}>Scroll to explore</span>
          </div>
        )}
      </div>
    </div>
  );
}
