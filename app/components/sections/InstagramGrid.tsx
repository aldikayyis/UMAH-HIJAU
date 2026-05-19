import Image from "next/image";
import { Camera } from "lucide-react";
import { INSTAGRAM_IMAGES } from "@/app/lib/data";

export default function InstagramGrid() {
  return (
    <section id="gallery" className="bg-cream2 py-20 px-8 md:px-14 text-center">
      <div className="flex items-center justify-center gap-3 mb-2">
        <div className="w-6 h-[0.5px] bg-terra" />
        <span className="text-[0.64rem] tracking-[0.22em] uppercase text-terra font-light">Follow Our Story</span>
        <div className="w-6 h-[0.5px] bg-terra" />
      </div>
      <p className="font-serif text-[0.9rem] italic text-sage-d mt-1">@umahhijaubali</p>

      <div className="grid grid-cols-3 md:grid-cols-5 gap-[3px] mt-10">
        {INSTAGRAM_IMAGES.map((item, i) => (
          <div key={i} className="relative group overflow-hidden cursor-pointer" style={{ aspectRatio: "1" }}>
            <Image
              src={item.src}
              alt={item.alt}
              fill
              className="object-cover transition-all duration-500 group-hover:scale-[1.08] group-hover:brightness-75"
            />
            <div className="absolute inset-0 flex items-center justify-center opacity-0
              group-hover:opacity-100 transition-opacity duration-300 bg-ink/40">
              <Camera size={22} color="white" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
