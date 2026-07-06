import React from 'react';
import { Droplets, ThermometerSun, Wind, AlertCircle, ShieldAlert } from 'lucide-react';

export default function Advisory() {
  return (
    <div className="bg-white rounded-3xl shadow-sm border border-[#D9D9C2] p-6">
      <h3 className="text-xl font-serif font-bold text-[#1B2418] mb-6 flex items-center gap-2">
        <ThermometerSun className="w-6 h-6 text-[#526448]" />
        Real-Time Advisory & Sensors
      </h3>

      {/* Emergency Hardware Alert */}
      <div className="bg-[#F9FAF2] border border-[#E9E9D0] rounded-2xl p-4 mb-6 relative overflow-hidden">
        <div className="absolute -right-4 -top-4 w-24 h-24 bg-[#E46C44] opacity-5 rounded-full"></div>
        <div className="flex items-start gap-4">
          <div className="p-3 bg-[#FEF2F2] rounded-xl shrink-0">
            <ShieldAlert className="w-6 h-6 text-[#E46C44]" />
          </div>
          <div>
            <h4 className="font-bold text-lg text-[#1B2418]">EMERGENCY ALERT: Waterproof Heat & Motion Sensor Triggered</h4>
            <p className="text-[#6A7165] text-sm mt-1">
              Unusual movement and heat signatures detected in Sector B (Night mode). Potential wild boar intrusion or dense pest swarm. 
              <strong className="text-[#E46C44]"> ACTION: Verify field immediately.</strong>
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="p-6 bg-white rounded-3xl border border-[#E9E9D0] flex flex-col justify-between shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <span className="uppercase text-xs font-bold tracking-wider text-[#A3B18A]">Soil Moisture</span>
            <Droplets className="w-5 h-5 text-[#526448]" />
          </div>
          <div className="flex items-end gap-2">
            <p className="text-4xl font-bold text-[#1B2418]">32%</p>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden mt-4">
            <div className="w-[32%] h-full bg-[#526448]"></div>
          </div>
        </div>
        
        <div className="p-6 bg-white rounded-3xl border border-[#E9E9D0] flex flex-col justify-between shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <span className="uppercase text-xs font-bold tracking-wider text-[#A3B18A]">Local Temp</span>
            <ThermometerSun className="w-5 h-5 text-[#526448]" />
          </div>
          <div className="flex items-end gap-2">
            <p className="text-4xl font-bold text-[#1B2418]">34°C</p>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden mt-4">
             <div className="w-[70%] h-full bg-[#E46C44] opacity-80"></div>
          </div>
        </div>

        <div className="p-6 bg-[#3E4E35] rounded-3xl border border-[#3E4E35] flex flex-col justify-between shadow-sm text-white">
          <div className="flex justify-between items-start mb-4">
            <span className="uppercase text-xs font-bold tracking-wider opacity-60">Forecast</span>
            <Wind className="w-5 h-5 text-[#A3B18A]" />
          </div>
          <div>
            <p className="text-3xl font-bold">Dry Spell</p>
            <p className="text-sm opacity-80 mt-1">Next 5 Days</p>
          </div>
        </div>
      </div>

      <div className="bg-[#E9EDC9] rounded-2xl p-4 flex items-start gap-4">
        <div className="w-12 h-12 bg-[#3E4E35] rounded-full flex items-center justify-center text-white shrink-0">
          <AlertCircle className="w-6 h-6" />
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase text-[#3E4E35] mb-1">Irrigation Guidance</h4>
          <p className="text-sm font-medium text-[#2D332A] leading-relaxed">
            Soil moisture is dropping rapidly due to the predicted 5-day dry spell. 
            Action: Start drip irrigation tonight at 8:00 PM for 2 hours to conserve groundwater. Do not apply nitrogen fertilizers until moisture improves.
          </p>
        </div>
      </div>
    </div>
  );
}
