import { Star, Lock, Clock, Home } from "lucide-react";
import { TRUST_ITEMS } from "@/app/lib/data";

const ICONS: Record<string, React.ReactNode> = {
  star:  <Star  size={18} />,
  lock:  <Lock  size={18} />,
  clock: <Clock size={18} />,
  home:  <Home  size={18} />,
};

export default function TrustBar() {
  return (
    <div className="bg-ink flex flex-col md:flex-row">
      {TRUST_ITEMS.map((item, i) => (
        <div
          key={item.icon}
          className={`flex items-center gap-3 px-12 py-5 flex-1 justify-start md:justify-center
            ${i < TRUST_ITEMS.length - 1 ? "border-b md:border-b-0 md:border-r border-white/7" : ""}`}
        >
          <div className="text-gold flex-shrink-0">{ICONS[item.icon]}</div>
          <div>
            <p className="text-white/82 font-normal text-[0.78rem] tracking-[0.04em] mb-0.5">{item.title}</p>
            <p className="text-white/48 text-[0.72rem] tracking-[0.06em]">{item.sub}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
