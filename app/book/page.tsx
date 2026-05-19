"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ROOMS } from "@/app/lib/data";
import { ArrowLeft, Check, ChevronDown } from "lucide-react";

const STEPS = ["Your Stay", "Your Details", "Confirmation"];

function BookingForm() {
  const params       = useSearchParams();
  const [step, setStep]             = useState(0);
  const [roomId, setRoomId]         = useState(params.get("room") ?? ROOMS[0].id);
  const [submitted, setSubmitted]   = useState(false);
  const [loading, setLoading]       = useState(false);
  const [nights, setNights]         = useState(3);

  const today = new Date();
  const defCI = new Date(today); defCI.setDate(today.getDate() + 7);
  const defCO = new Date(today); defCO.setDate(today.getDate() + 10);
  const fmt   = (d: Date) => d.toISOString().split("T")[0];

  const [checkin,  setCheckin]  = useState(fmt(defCI));
  const [checkout, setCheckout] = useState(fmt(defCO));

  const [form, setForm] = useState({ firstName:"", lastName:"", email:"", phone:"", country:"", requests:"" });

  const room = ROOMS.find(r => r.id === roomId) ?? ROOMS[0];

  useEffect(() => {
    if (checkin && checkout) {
      const diff = (new Date(checkout).getTime() - new Date(checkin).getTime()) / 86400000;
      if (diff > 0) setNights(Math.round(diff));
    }
  }, [checkin, checkout]);

  const total = room.price * nights;

  const handleNext = () => {
    if (step < STEPS.length - 1) setStep(s => s + 1);
  };

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 2000);
  };

  // ─ Style helpers ─
  const inputStyle: React.CSSProperties = {
    width:"100%", background:"rgba(255,255,255,0.04)", border:"0.5px solid rgba(255,255,255,0.14)",
    color:"#fff", padding:"0.9rem 1rem", fontFamily:"'Jost',sans-serif", fontSize:"0.84rem",
    fontWeight:300, outline:"none", appearance:"none" as const, transition:"border-color 0.25s",
    colorScheme:"dark" as const,
  };
  const labelStyle: React.CSSProperties = {
    display:"block", fontSize:"0.62rem", letterSpacing:"0.18em",
    textTransform:"uppercase" as const, color:"#c9a65a", marginBottom:"0.45rem", fontWeight:400,
  };
  const btnPrimary: React.CSSProperties = {
    width:"100%", background:"#b86a3c", border:"none", color:"#fff",
    padding:"1.1rem", fontFamily:"'Jost',sans-serif", fontSize:"0.74rem",
    letterSpacing:"0.18em", textTransform:"uppercase" as const, cursor:"pointer", fontWeight:400,
    transition:"background 0.25s",
  };

  if (submitted) {
    return (
      <motion.div initial={{ opacity:0, scale:0.95 }} animate={{ opacity:1, scale:1 }}
        style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", minHeight:"60vh", textAlign:"center", padding:"3rem" }}>
        <motion.div
          initial={{ scale:0 }} animate={{ scale:1 }} transition={{ type:"spring", stiffness:200, delay:0.2 }}
          style={{ width:"72px", height:"72px", borderRadius:"50%", background:"rgba(78,115,82,0.2)", border:"1px solid #4e7352", display:"flex", alignItems:"center", justifyContent:"center", marginBottom:"2rem" }}
        >
          <Check size={28} color="#4e7352" />
        </motion.div>
        <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"2.5rem", fontWeight:300, color:"#fff", marginBottom:"1rem" }}>
          Booking Request Sent!
        </h2>
        <p style={{ fontSize:"0.9rem", color:"rgba(255,255,255,0.5)", lineHeight:1.8, maxWidth:"420px", marginBottom:"0.5rem" }}>
          Thank you, <strong style={{ color:"#fff", fontWeight:400 }}>{form.firstName}</strong>. We&apos;ve received your request for
          the <strong style={{ color:"#c9a65a", fontWeight:400 }}>{room.name}</strong>.
        </p>
        <p style={{ fontSize:"0.9rem", color:"rgba(255,255,255,0.5)", lineHeight:1.8, maxWidth:"420px", marginBottom:"2.5rem" }}>
          Our team will confirm your reservation via email at <strong style={{ color:"#fff", fontWeight:400 }}>{form.email}</strong> within 24 hours.
        </p>
        <Link href="/" style={{ display:"inline-flex", alignItems:"center", gap:"0.7rem", color:"#c9a65a", textDecoration:"none", fontSize:"0.74rem", letterSpacing:"0.16em", textTransform:"uppercase" }}>
          <ArrowLeft size={14} /> Back to Home
        </Link>
      </motion.div>
    );
  }

  return (
    <div style={{ display:"grid", gridTemplateColumns:"1fr 420px", gap:"4rem", alignItems:"start" }}>

      {/* ── LEFT: Form ── */}
      <div>
        {/* Step indicators */}
        <div style={{ display:"flex", alignItems:"center", gap:0, marginBottom:"3rem" }}>
          {STEPS.map((s, i) => (
            <div key={s} style={{ display:"flex", alignItems:"center" }}>
              <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:"0.4rem" }}>
                <motion.div
                  animate={{ background: i <= step ? "#c9a65a" : "rgba(255,255,255,0.1)", borderColor: i <= step ? "#c9a65a" : "rgba(255,255,255,0.2)" }}
                  style={{ width:"32px", height:"32px", borderRadius:"50%", border:"1px solid", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"0.72rem", color: i <= step ? "#1a1a14" : "rgba(255,255,255,0.4)", fontWeight: i <= step ? 500 : 300, transition:"all 0.4s" }}
                >
                  {i < step ? <Check size={14} /> : i + 1}
                </motion.div>
                <span style={{ fontSize:"0.6rem", letterSpacing:"0.12em", textTransform:"uppercase", color: i === step ? "#fff" : "rgba(255,255,255,0.35)", whiteSpace:"nowrap" }}>{s}</span>
              </div>
              {i < STEPS.length - 1 && (
                <div style={{ width:"80px", height:"0.5px", background: i < step ? "#c9a65a" : "rgba(255,255,255,0.15)", margin:"0 0.8rem 1.4rem", transition:"background 0.4s" }} />
              )}
            </div>
          ))}
        </div>

        {/* ── STEP 0: Your Stay ── */}
        {step === 0 && (
          <motion.div key="step0" initial={{ opacity:0, x:30 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:-30 }} transition={{ duration:0.5 }}>
            <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"2rem", fontWeight:300, color:"#fff", marginBottom:"2rem" }}>
              Choose your <em style={{ fontStyle:"italic", color:"#d4845a" }}>retreat.</em>
            </h2>

            {/* Room selector */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"1rem", marginBottom:"1.5rem" }}>
              {ROOMS.map(r => (
                <motion.div key={r.id}
                  onClick={() => setRoomId(r.id)}
                  whileHover={{ y:-2 }}
                  style={{ position:"relative", cursor:"pointer", border: r.id === roomId ? "1px solid #c9a65a" : "0.5px solid rgba(255,255,255,0.12)", background: r.id === roomId ? "rgba(201,166,90,0.06)" : "rgba(255,255,255,0.02)", padding:"1.2rem", transition:"all 0.25s" }}
                >
                  {r.id === roomId && (
                    <div style={{ position:"absolute", top:"0.8rem", right:"0.8rem", width:"18px", height:"18px", background:"#c9a65a", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center" }}>
                      <Check size={10} color="#1a1a14" />
                    </div>
                  )}
                  <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"1.05rem", fontWeight:300, color: r.id === roomId ? "#c9a65a" : "#fff", marginBottom:"0.3rem" }}>{r.name}</p>
                  <p style={{ fontSize:"0.7rem", color:"rgba(255,255,255,0.38)", letterSpacing:"0.06em" }}>{r.meta.join(" · ")}</p>
                  <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"1.3rem", fontWeight:300, color: r.id === roomId ? "#c9a65a" : "rgba(255,255,255,0.7)", marginTop:"0.6rem" }}>${r.price}<span style={{ fontSize:"0.65rem", fontFamily:"'Jost',sans-serif", color:"rgba(255,255,255,0.3)" }}>/night</span></p>
                </motion.div>
              ))}
            </div>

            {/* Dates */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"1rem", marginBottom:"1rem" }}>
              <div>
                <label style={labelStyle}>Check In</label>
                <input type="date" value={checkin} onChange={e => setCheckin(e.target.value)}
                  style={inputStyle} onFocus={e => e.target.style.borderColor="rgba(201,166,90,0.5)"}
                  onBlur={e => e.target.style.borderColor="rgba(255,255,255,0.14)"} />
              </div>
              <div>
                <label style={labelStyle}>Check Out</label>
                <input type="date" value={checkout} onChange={e => setCheckout(e.target.value)}
                  style={inputStyle} onFocus={e => e.target.style.borderColor="rgba(201,166,90,0.5)"}
                  onBlur={e => e.target.style.borderColor="rgba(255,255,255,0.14)"} />
              </div>
            </div>

            {/* Guests */}
            <div style={{ marginBottom:"2rem" }}>
              <label style={labelStyle}>Number of Guests</label>
              <div style={{ position:"relative" }}>
                <select style={{ ...inputStyle, cursor:"pointer" }}
                  onFocus={e => e.target.style.borderColor="rgba(201,166,90,0.5)"}
                  onBlur={e => e.target.style.borderColor="rgba(255,255,255,0.14)"}
                >
                  <option style={{ background:"#1a1a14" }}>2 Adults</option>
                  <option style={{ background:"#1a1a14" }}>2 Adults, 1 Child</option>
                  <option style={{ background:"#1a1a14" }}>4 Adults</option>
                </select>
                <ChevronDown size={14} color="rgba(255,255,255,0.3)" style={{ position:"absolute", right:"1rem", top:"50%", transform:"translateY(-50%)", pointerEvents:"none" }} />
              </div>
            </div>

            <motion.button whileHover={{ background:"#d4845a" }} style={btnPrimary} onClick={handleNext}>
              Continue to Details →
            </motion.button>
          </motion.div>
        )}

        {/* ── STEP 1: Your Details ── */}
        {step === 1 && (
          <motion.div key="step1" initial={{ opacity:0, x:30 }} animate={{ opacity:1, x:0 }} transition={{ duration:0.5 }}>
            <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"2rem", fontWeight:300, color:"#fff", marginBottom:"2rem" }}>
              Tell us <em style={{ fontStyle:"italic", color:"#d4845a" }}>about you.</em>
            </h2>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"1rem", marginBottom:"1rem" }}>
              <div>
                <label style={labelStyle}>First Name</label>
                <input type="text" placeholder="James" value={form.firstName}
                  onChange={e => setForm(f => ({...f, firstName:e.target.value}))}
                  style={inputStyle} onFocus={e => e.target.style.borderColor="rgba(201,166,90,0.5)"}
                  onBlur={e => e.target.style.borderColor="rgba(255,255,255,0.14)"} />
              </div>
              <div>
                <label style={labelStyle}>Last Name</label>
                <input type="text" placeholder="Smith" value={form.lastName}
                  onChange={e => setForm(f => ({...f, lastName:e.target.value}))}
                  style={inputStyle} onFocus={e => e.target.style.borderColor="rgba(201,166,90,0.5)"}
                  onBlur={e => e.target.style.borderColor="rgba(255,255,255,0.14)"} />
              </div>
            </div>

            <div style={{ marginBottom:"1rem" }}>
              <label style={labelStyle}>Email Address</label>
              <input type="email" placeholder="james@example.com" value={form.email}
                onChange={e => setForm(f => ({...f, email:e.target.value}))}
                style={inputStyle} onFocus={e => e.target.style.borderColor="rgba(201,166,90,0.5)"}
                onBlur={e => e.target.style.borderColor="rgba(255,255,255,0.14)"} />
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"1rem", marginBottom:"1rem" }}>
              <div>
                <label style={labelStyle}>Phone Number</label>
                <input type="tel" placeholder="+44 7700 000000" value={form.phone}
                  onChange={e => setForm(f => ({...f, phone:e.target.value}))}
                  style={inputStyle} onFocus={e => e.target.style.borderColor="rgba(201,166,90,0.5)"}
                  onBlur={e => e.target.style.borderColor="rgba(255,255,255,0.14)"} />
              </div>
              <div>
                <label style={labelStyle}>Country</label>
                <div style={{ position:"relative" }}>
                  <select style={{ ...inputStyle, cursor:"pointer" }}
                    value={form.country} onChange={e => setForm(f => ({...f, country:e.target.value}))}
                    onFocus={e => e.target.style.borderColor="rgba(201,166,90,0.5)"}
                    onBlur={e => e.target.style.borderColor="rgba(255,255,255,0.14)"}
                  >
                    <option style={{ background:"#1a1a14" }} value="">Select country</option>
                    {["United Kingdom","United States","Australia","Germany","France","Singapore","Japan","UAE","Indonesia","Other"].map(c => (
                      <option key={c} value={c} style={{ background:"#1a1a14" }}>{c}</option>
                    ))}
                  </select>
                  <ChevronDown size={14} color="rgba(255,255,255,0.3)" style={{ position:"absolute", right:"1rem", top:"50%", transform:"translateY(-50%)", pointerEvents:"none" }} />
                </div>
              </div>
            </div>

            <div style={{ marginBottom:"2rem" }}>
              <label style={labelStyle}>Special Requests <span style={{ color:"rgba(255,255,255,0.3)", textTransform:"none", letterSpacing:0 }}>(optional)</span></label>
              <textarea placeholder="Dietary requirements, special occasions, accessibility needs..." rows={3}
                value={form.requests} onChange={e => setForm(f => ({...f, requests:e.target.value}))}
                style={{ ...inputStyle, resize:"none" as const, lineHeight:1.6 }}
                onFocus={e => e.target.style.borderColor="rgba(201,166,90,0.5)"}
                onBlur={e => e.target.style.borderColor="rgba(255,255,255,0.14)"}
              />
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"1rem" }}>
              <motion.button whileHover={{ background:"rgba(255,255,255,0.08)" }}
                onClick={() => setStep(0)}
                style={{ ...btnPrimary, background:"rgba(255,255,255,0.04)", border:"0.5px solid rgba(255,255,255,0.15)" }}>
                ← Back
              </motion.button>
              <motion.button whileHover={{ background:"#d4845a" }} style={btnPrimary} onClick={handleNext}
                disabled={!form.firstName || !form.email}>
                Review Booking →
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* ── STEP 2: Confirmation ── */}
        {step === 2 && (
          <motion.div key="step2" initial={{ opacity:0, x:30 }} animate={{ opacity:1, x:0 }} transition={{ duration:0.5 }}>
            <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"2rem", fontWeight:300, color:"#fff", marginBottom:"2rem" }}>
              Review your <em style={{ fontStyle:"italic", color:"#d4845a" }}>booking.</em>
            </h2>

            {/* Summary rows */}
            {[
              { label:"Cottage",   value: room.name },
              { label:"Check In",  value: new Date(checkin).toLocaleDateString("en-GB", { weekday:"long", day:"numeric", month:"long", year:"numeric" }) },
              { label:"Check Out", value: new Date(checkout).toLocaleDateString("en-GB", { weekday:"long", day:"numeric", month:"long", year:"numeric" }) },
              { label:"Duration",  value: `${nights} night${nights>1?"s":""}` },
              { label:"Guest",     value: `${form.firstName} ${form.lastName}` },
              { label:"Email",     value: form.email },
            ].map(row => (
              <div key={row.label} style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline", padding:"0.9rem 0", borderBottom:"0.5px solid rgba(255,255,255,0.07)" }}>
                <span style={{ fontSize:"0.7rem", letterSpacing:"0.12em", textTransform:"uppercase", color:"rgba(255,255,255,0.38)" }}>{row.label}</span>
                <span style={{ fontSize:"0.88rem", color:"rgba(255,255,255,0.82)", fontWeight:300 }}>{row.value}</span>
              </div>
            ))}

            {/* Total */}
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline", padding:"1.2rem 0", borderBottom:"0.5px solid rgba(201,166,90,0.3)", marginBottom:"1.5rem" }}>
              <span style={{ fontSize:"0.7rem", letterSpacing:"0.12em", textTransform:"uppercase", color:"rgba(255,255,255,0.38)" }}>Total</span>
              <div style={{ textAlign:"right" }}>
                <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"2rem", fontWeight:300, color:"#c9a65a", lineHeight:1 }}>${total.toLocaleString()}</p>
                <p style={{ fontSize:"0.65rem", color:"rgba(255,255,255,0.3)", marginTop:"0.2rem" }}>Taxes & fees included</p>
              </div>
            </div>

            <p style={{ fontSize:"0.76rem", color:"rgba(255,255,255,0.38)", lineHeight:1.7, marginBottom:"1.5rem" }}>
              By confirming, you agree to our booking terms. Free cancellation available up to 7 days before check-in. A confirmation email will be sent to <span style={{ color:"#c9a65a" }}>{form.email}</span>.
            </p>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"1rem" }}>
              <motion.button whileHover={{ background:"rgba(255,255,255,0.08)" }}
                onClick={() => setStep(1)}
                style={{ ...btnPrimary, background:"rgba(255,255,255,0.04)", border:"0.5px solid rgba(255,255,255,0.15)" }}>
                ← Back
              </motion.button>
              <motion.button whileHover={{ background:"#d4845a" }}
                style={{ ...btnPrimary, background: loading ? "#4e7352" : "#b86a3c" }}
                onClick={handleSubmit} disabled={loading}
              >
                {loading ? "Confirming…" : "Confirm Booking"}
              </motion.button>
            </div>
          </motion.div>
        )}
      </div>

      {/* ── RIGHT: Summary Card ── */}
      <motion.div
        initial={{ opacity:0, y:40 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.3, duration:0.9 }}
        style={{ position:"sticky", top:"6rem" }}
      >
        {/* Room image */}
        <div style={{ position:"relative", height:"220px", overflow:"hidden", marginBottom:"0" }}>
          <Image src={room.image} alt={room.name} fill style={{ objectFit:"cover" }} />
          <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top, rgba(8,14,8,0.7) 0%, transparent 60%)" }} />
          {room.tag && (
            <div style={{ position:"absolute", top:"1rem", left:"1rem", background:"rgba(201,166,90,0.15)", border:"0.5px solid rgba(201,166,90,0.4)", color:"#c9a65a", fontSize:"0.58rem", letterSpacing:"0.16em", textTransform:"uppercase", padding:"0.28rem 0.75rem" }}>
              {room.tag}
            </div>
          )}
          <div style={{ position:"absolute", bottom:"1rem", left:"1.5rem" }}>
            <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"1.3rem", fontWeight:300, color:"#fff" }}>{room.name}</p>
          </div>
        </div>

        {/* Price breakdown */}
        <div style={{ background:"rgba(255,255,255,0.04)", border:"0.5px solid rgba(255,255,255,0.1)", padding:"1.6rem" }}>
          <p style={{ fontSize:"0.64rem", letterSpacing:"0.18em", textTransform:"uppercase", color:"rgba(255,255,255,0.38)", marginBottom:"1.2rem" }}>Price Summary</p>

          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"0.8rem" }}>
            <span style={{ fontSize:"0.84rem", color:"rgba(255,255,255,0.6)" }}>${room.price} × {nights} nights</span>
            <span style={{ fontSize:"0.84rem", color:"#fff" }}>${(room.price * nights).toLocaleString()}</span>
          </div>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"0.8rem" }}>
            <span style={{ fontSize:"0.84rem", color:"rgba(255,255,255,0.6)" }}>Taxes & fees</span>
            <span style={{ fontSize:"0.84rem", color:"#fff" }}>Included</span>
          </div>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"0.8rem" }}>
            <span style={{ fontSize:"0.84rem", color:"rgba(255,255,255,0.6)" }}>Farm breakfast</span>
            <span style={{ fontSize:"0.84rem", color:"#4e7352" }}>Complimentary</span>
          </div>
          <div style={{ height:"0.5px", background:"rgba(255,255,255,0.1)", margin:"1.2rem 0" }} />
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline" }}>
            <span style={{ fontSize:"0.74rem", letterSpacing:"0.12em", textTransform:"uppercase", color:"rgba(255,255,255,0.5)" }}>Total</span>
            <div style={{ textAlign:"right" }}>
              <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"1.8rem", fontWeight:300, color:"#c9a65a", lineHeight:1 }}>${total.toLocaleString()}</p>
            </div>
          </div>
        </div>

        {/* Perks */}
        <div style={{ padding:"1.2rem 1.6rem", background:"rgba(78,115,82,0.08)", border:"0.5px solid rgba(78,115,82,0.2)", marginTop:"0.8rem" }}>
          {["Free cancellation up to 7 days before", "Daily farm-to-table breakfast", "Airport transfer available", "24/7 concierge support"].map(p => (
            <div key={p} style={{ display:"flex", alignItems:"center", gap:"0.7rem", padding:"0.4rem 0" }}>
              <Check size={12} color="#4e7352" style={{ flexShrink:0 }} />
              <span style={{ fontSize:"0.76rem", color:"rgba(255,255,255,0.5)" }}>{p}</span>
            </div>
          ))}
        </div>

        {/* Need help */}
        <p style={{ textAlign:"center", fontSize:"0.72rem", color:"rgba(255,255,255,0.35)", marginTop:"1.2rem", lineHeight:1.6 }}>
          Need help? <a href="mailto:hello@umahhijau.com" style={{ color:"#c9a65a", textDecoration:"none" }}>hello@umahhijau.com</a>
        </p>
      </motion.div>
    </div>
  );
}

export default function BookPage() {
  return (
    <div style={{ minHeight:"100vh", background:"#1a1a14" }}>
      {/* Top nav */}
      <nav style={{ position:"sticky", top:0, zIndex:100, background:"rgba(26,26,20,0.96)", backdropFilter:"blur(18px)", borderBottom:"0.5px solid rgba(201,166,90,0.14)", padding:"1.2rem 3.5rem", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <Link href="/" style={{ display:"flex", alignItems:"center", gap:"0.7rem", color:"rgba(255,255,255,0.6)", textDecoration:"none", fontSize:"0.72rem", letterSpacing:"0.14em", textTransform:"uppercase", transition:"color 0.25s" }}
          onMouseEnter={e => (e.currentTarget.style.color="#fff")}
          onMouseLeave={e => (e.currentTarget.style.color="rgba(255,255,255,0.6)")}
        >
          <ArrowLeft size={14} /> Back to Home
        </Link>
        <Link href="/" style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"1.25rem", fontWeight:400, letterSpacing:"0.18em", textTransform:"uppercase", color:"#fff", textDecoration:"none" }}>
          Umah <span style={{ color:"#c9a65a" }}>Hijau</span>
        </Link>
        <div style={{ display:"flex", alignItems:"center", gap:"0.5rem" }}>
          <div style={{ width:"8px", height:"8px", borderRadius:"50%", background:"#4e7352" }} />
          <span style={{ fontSize:"0.68rem", letterSpacing:"0.12em", textTransform:"uppercase", color:"rgba(255,255,255,0.45)" }}>Secure Booking</span>
        </div>
      </nav>

      {/* Hero banner */}
      <div style={{ position:"relative", height:"240px", overflow:"hidden" }}>
        <Image src="/images/pool-main.jpg" alt="Umah Hijau" fill style={{ objectFit:"cover", objectPosition:"center 60%" }} />
        <div style={{ position:"absolute", inset:0, background:"rgba(8,14,8,0.7)" }} />
        <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", textAlign:"center" }}>
          <motion.p initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.2 }}
            style={{ fontSize:"0.65rem", letterSpacing:"0.22em", textTransform:"uppercase", color:"#c9a65a", marginBottom:"0.8rem" }}>
            Reserve Your Stay
          </motion.p>
          <motion.h1 initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.35 }}
            style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(2.5rem,5vw,4rem)", fontWeight:300, color:"#fff", lineHeight:1.05 }}>
            Begin Your <em style={{ fontStyle:"italic", color:"rgba(255,255,255,0.7)" }}>Bali Story.</em>
          </motion.h1>
        </div>
      </div>

      {/* Form */}
      <div style={{ maxWidth:"1200px", margin:"0 auto", padding:"4rem 3.5rem" }}>
        <Suspense fallback={<div style={{ color:"rgba(255,255,255,0.4)", textAlign:"center", padding:"4rem" }}>Loading…</div>}>
          <BookingForm />
        </Suspense>
      </div>
    </div>
  );
}
