import React, { useState, useRef } from 'react';
import { Camera, Upload, AlertTriangle, Send, Loader2 } from 'lucide-react';

export default function HealthLogger() {
  const [image, setImage] = useState<string | null>(null);
  const [text, setText] = useState('');
  const [advice, setAdvice] = useState('');
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!text && !image) return;
    
    setLoading(true);
    setAdvice('');
    try {
      const res = await fetch('/api/analyze-crop', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, image }),
      });
      const data = await res.json();
      if (data.advice) {
        setAdvice(data.advice);
      } else {
        setAdvice("Failed to get advice. Please try again.");
      }
    } catch (err) {
      setAdvice("Error connecting to Kisan-Net server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-[#D9D9C2] p-6 overflow-hidden">
      <h3 className="text-xl font-serif font-bold text-[#1B2418] mb-4 flex items-center gap-2">
        <Camera className="w-6 h-6 text-[#526448]" />
        Crop Health Logger
      </h3>
      
      <p className="text-sm text-[#6A7165] mb-6">
        Upload a photo of your crop or describe the symptoms (e.g., "yellowing leaves"). Our AI will diagnose the issue and escalate severe cases to Rythu Seva Kendras.
      </p>

      <div className="space-y-4">
        {/* Image Preview */}
        {image && (
          <div className="relative w-full h-48 rounded-2xl overflow-hidden border border-[#D9D9C2]">
            <img src={image} alt="Crop" className="w-full h-full object-cover" />
            <button 
              onClick={() => setImage(null)}
              className="absolute top-2 right-2 bg-[#2D332A]/50 text-white p-1 rounded-full hover:bg-[#2D332A]/70"
            >
              &times;
            </button>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3">
          <input 
            type="file" 
            accept="image/*" 
            className="hidden" 
            ref={fileInputRef} 
            onChange={handleImageUpload}
          />
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-[#F4F4EE] text-[#2D332A] font-bold rounded-2xl hover:bg-[#E9E9D0] transition-colors border border-[#D9D9C2]"
          >
            <Upload className="w-5 h-5 text-[#526448]" />
            Upload Photo
          </button>
        </div>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Describe any symptoms, voice-to-text input goes here..."
          className="w-full p-4 rounded-2xl border border-[#D9D9C2] focus:ring-2 focus:ring-[#A3B18A] focus:border-[#526448] outline-none resize-none h-24 bg-white text-[#2D332A]"
        />

        <button 
          onClick={handleAnalyze}
          disabled={loading || (!text && !image)}
          className="w-full py-4 bg-[#3E4E35] text-white rounded-2xl font-bold hover:bg-[#2D332A] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-sm"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              Get AI Diagnosis
            </>
          )}
        </button>

        {/* Advice Output */}
        {advice && (
          <div className="mt-6 p-5 rounded-2xl border bg-[#F9FAF2] border-[#E9E9D0]">
            <div className="flex items-start gap-3">
              <div className="shrink-0">
                <AlertTriangle className={advice.includes('IMMEDIATE') || advice.includes('Rythu Seva Kendra') ? "w-6 h-6 text-[#E46C44]" : "w-6 h-6 text-[#526448]"} />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-[#1B2418] mb-2">Kisan-Net Advice (SMS Preview)</h4>
                <p className="text-[#2D332A] whitespace-pre-wrap leading-relaxed">{advice}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
