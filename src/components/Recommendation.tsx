import React from 'react';
import { Sprout, MapPin, CheckCircle2 } from 'lucide-react';

export default function Recommendation() {
  return (
    <div className="bg-white rounded-3xl shadow-sm border border-[#D9D9C2] p-6 h-full flex flex-col">
      <h3 className="text-xl font-serif font-bold text-[#1B2418] mb-4 flex items-center gap-2">
        <Sprout className="w-6 h-6 text-[#526448]" />
        Smart Crop Recommendation
      </h3>
      <p className="text-sm text-[#6A7165] mb-6">
        Based on real-time satellite imagery, groundwater depth, and regional soil health data.
      </p>

      <div className="bg-[#F9FAF2] rounded-2xl p-4 border border-[#E9E9D0] mb-6">
        <div className="flex items-center gap-2 text-[#2D332A] mb-2">
          <MapPin className="w-4 h-4 text-[#A3B18A]" />
          <span className="text-sm font-bold">Location: Anantapur District</span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm text-[#6A7165]">
          <div>Soil: <span className="font-bold text-[#1B2418]">Red Sandy Loam</span></div>
          <div>Groundwater: <span className="font-bold text-[#E46C44]">Low (80ft)</span></div>
        </div>
      </div>

      <div className="space-y-4 flex-1 flex flex-col justify-end">
        <div className="p-6 rounded-3xl border border-[#3E4E35] bg-[#3E4E35] text-white relative overflow-hidden flex flex-col">
          <div className="absolute top-0 right-0 bg-[#A3B18A] text-[#1B2418] text-xs font-bold px-3 py-1.5 rounded-bl-xl">
            98% Match
          </div>
          <span className="uppercase text-xs font-bold tracking-wider opacity-60 mb-2">Optimal Choice</span>
          <h4 className="font-bold text-2xl mb-1">Foxtail Millet <span className="opacity-80 font-normal text-lg">(Korra)</span></h4>
          <p className="text-sm opacity-90 mt-1 mb-4 italic">Highly drought-resistant, perfect for current low groundwater levels and upcoming dry monsoon predictions.</p>
          <ul className="text-xs space-y-2 opacity-90">
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#A3B18A]" /> Low water requirement</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#A3B18A]" /> 90-day harvest cycle</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#A3B18A]" /> High market demand</li>
          </ul>
        </div>

        <div className="p-5 rounded-3xl border border-[#D9D9C2] bg-[#F4F4EE] opacity-80 hover:opacity-100 transition-opacity">
          <h4 className="font-bold text-[#1B2418] text-lg">Groundnut</h4>
          <p className="text-sm text-[#6A7165] mt-1">Secondary option. Requires moderate irrigation. Not recommended if dry spell extends beyond 15 days.</p>
        </div>
      </div>
    </div>
  );
}
