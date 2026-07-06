/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Download, Leaf } from 'lucide-react';
import HealthLogger from './components/HealthLogger';
import Advisory from './components/Advisory';
import Recommendation from './components/Recommendation';
import { generatePdf } from './utils/pdfGenerator';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F4F4EE] text-[#2D332A] font-sans selection:bg-[#A3B18A]/30">
      <header className="bg-white border-b border-[#D9D9C2] sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-[#3E4E35] p-2 rounded-lg">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-serif font-bold text-[#1B2418] tracking-tight">Kisan-Net</h1>
          </div>
          <button 
            onClick={generatePdf}
            className="flex items-center gap-2 bg-[#A3B18A] text-[#1B2418] hover:bg-[#8da074] px-4 py-2 rounded-full font-bold transition-colors shadow-sm text-sm"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Download PPT (PDF)</span>
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Pitch Paragraph */}
        <section className="mb-10 max-w-4xl">
          <h2 className="text-3xl font-serif font-bold text-[#1B2418] mb-4 tracking-tight">AI-Powered Intelligence for Marginal Farmers</h2>
        </section>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">
            <Advisory />
            <HealthLogger />
          </div>
          <div className="lg:col-span-4">
            <Recommendation />
          </div>
        </div>
      </main>
    </div>
  );
}

