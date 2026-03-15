import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';

export default function Enrollment({ onBack }: { onBack: () => void }) {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-red-600 selection:text-white overflow-hidden relative">
      {/* Technical Grid Overlay */}
      <div className="absolute inset-0 pointer-events-none z-40 opacity-20 overflow-hidden">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="absolute top-0 left-0 w-full h-[1px] bg-white/10" style={{ top: '10%' }} />
        <div className="absolute top-0 left-0 w-full h-[1px] bg-white/10" style={{ top: '90%' }} />
        <div className="absolute top-0 left-0 w-[1px] h-full bg-white/10" style={{ left: '5%' }} />
        <div className="absolute top-0 left-0 w-[1px] h-full bg-white/10" style={{ left: '95%' }} />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <nav className="border-b border-white/10 backdrop-blur-3xl bg-black/40 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-8 py-6 flex justify-between items-center">
            <button
              onClick={onBack}
              className="flex items-center gap-2 hover:text-red-500 transition-all text-white/60"
            >
              <ArrowLeft size={24} />
              <span className="text-[10px] font-mono uppercase tracking-widest">Back to Login</span>
            </button>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-col text-right"
            >
              <h1 className="text-3xl font-display font-black text-white tracking-tighter uppercase">
                DepEd <span className="text-red-500">Enrollment</span>
              </h1>
              <p className="text-[10px] font-mono uppercase tracking-[0.2em] opacity-60 mt-2">Form Submission</p>
            </motion.div>
          </div>
        </nav>

        {/* Content */}
        <div className="max-w-5xl mx-auto px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-br from-gray-900/80 to-black border border-red-500/30 rounded-xl shadow-2xl overflow-hidden backdrop-blur-xl"
          >
            {/* Form Header */}
            <div className="p-8 border-b border-red-500/20 bg-gradient-to-r from-red-900/20 to-black">
              <div className="flex gap-6 items-center">
                <div className="w-24 h-24 bg-gray-900 rounded-full flex items-center justify-center border-2 border-red-500/50 overflow-hidden">
                  <img 
                    src="/deped image.jpg" 
                    alt="DepEd" 
                    className="w-20 h-20 object-contain" 
                  />
                </div>
                <div>
                  <h2 className="text-2xl font-black uppercase leading-tight tracking-tight text-white mb-1">
                    DepEd Enrollment Form
                  </h2>
                  <p className="text-xs font-bold italic text-red-400 mb-3">THIS FORM IS NOT FOR SALE.</p>
                  <div className="flex gap-4 text-[10px]">
                    <span className="font-bold uppercase text-white/70">School Year:</span>
                    <div className="flex gap-0.5">
                      {[2,0,2,6].map((n, i) => <div key={i} className="w-5 h-6 border border-red-500/50 flex items-center justify-center font-bold bg-red-500/10">{n}</div>)}
                      <div className="mx-1 text-white/50">-</div>
                      {[2,0,2,7].map((n, i) => <div key={i} className="w-5 h-6 border border-red-500/50 flex items-center justify-center font-bold bg-red-500/10">{n}</div>)}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Body - Scrollable */}
            <div className="p-8 overflow-y-auto max-h-[calc(100vh-400px)] space-y-8 text-[11px]">
              {/* Instructions */}
              <div className="bg-red-500/10 p-4 border border-red-500/30 font-bold uppercase text-[10px] leading-relaxed rounded-lg">
                INSTRUCTIONS: Print legibly all information required in CAPITAL letters. Submit accomplished form to the Person-in-Charge/Registrar/Class Adviser. Use black or blue pen only.
              </div>

              {/* Section: Learner Information */}
              <section>
                <div className="bg-gradient-to-r from-red-600/20 to-black text-white p-3 text-center font-black uppercase tracking-widest mb-6 border border-red-500/30 rounded-lg">
                  Learner Information
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-b border-red-500/20 pb-6">
                  <div className="flex flex-col gap-2">
                    <label className="font-bold uppercase text-[9px] text-red-400">PSA Birth Certificate No.</label>
                    <input type="text" className="border-b border-white/20 focus:outline-none bg-transparent py-2 font-mono text-sm text-white placeholder-white/40 focus:border-red-500" placeholder="ENTER PSA NUMBER" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-bold uppercase text-[9px] text-red-400">Learner Reference No. (LRN)</label>
                    <input type="text" className="border-b border-white/20 focus:outline-none bg-transparent py-2 font-mono text-sm text-white placeholder-white/40 focus:border-red-500" placeholder="ENTER 12-DIGIT LRN" />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-6 mt-6">
                  <div className="flex flex-col gap-2">
                    <label className="font-bold uppercase text-[9px] text-white/70">Last Name</label>
                    <input type="text" className="border border-red-500/30 p-2 focus:bg-red-500/10 outline-none font-bold text-sm bg-white/5 text-white" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-bold uppercase text-[9px] text-white/70">First Name</label>
                    <input type="text" className="border border-red-500/30 p-2 focus:bg-red-500/10 outline-none font-bold text-sm bg-white/5 text-white" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-bold uppercase text-[9px] text-white/70">Middle Name</label>
                    <input type="text" className="border border-red-500/30 p-2 focus:bg-red-500/10 outline-none font-bold text-sm bg-white/5 text-white" />
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-6">
                  <div className="flex flex-col gap-2">
                    <label className="font-bold uppercase text-[9px] text-red-400">Birthdate</label>
                    <input type="date" className="border border-red-500/30 p-1 font-bold bg-white/5 text-white" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-bold uppercase text-[9px] text-red-400">Sex</label>
                    <select className="border border-red-500/30 p-1 font-bold bg-white/5 text-white">
                      <option value="" className="bg-black">SELECT</option>
                      <option value="M" className="bg-black">MALE</option>
                      <option value="F" className="bg-black">FEMALE</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-bold uppercase text-[9px] text-red-400">Age</label>
                    <input type="number" className="border border-red-500/30 p-1 font-bold bg-white/5 text-white" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-bold uppercase text-[9px] text-red-400">4Ps Beneficiary?</label>
                    <div className="flex gap-4 mt-1">
                      <label className="flex items-center gap-1 text-white/80"><input type="radio" name="4ps" className="accent-red-500" /> Yes</label>
                      <label className="flex items-center gap-1 text-white/80"><input type="radio" name="4ps" className="accent-red-500" /> No</label>
                    </div>
                  </div>
                </div>
              </section>

              {/* Section: Address */}
              <section>
                <div className="bg-gradient-to-r from-red-600/20 to-black text-white p-3 text-center font-black uppercase tracking-widest mb-6 border border-red-500/30 rounded-lg">
                  Current Address
                </div>
                <div className="grid grid-cols-4 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="font-bold text-[9px] uppercase text-white/70">House No.</label>
                    <input className="border border-red-500/30 p-2 font-bold bg-white/5 text-white" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="font-bold text-[9px] uppercase text-white/70">Sitio/Street Name</label>
                    <input className="border border-red-500/30 p-2 font-bold bg-white/5 text-white" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="font-bold text-[9px] uppercase text-white/70">Barangay</label>
                    <input className="border border-red-500/30 p-2 font-bold bg-white/5 text-white" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="font-bold text-[9px] uppercase text-white/70">Municipality/City</label>
                    <input className="border border-red-500/30 p-2 font-bold bg-white/5 text-white" />
                  </div>
                </div>
              </section>

              {/* Section: Parent/Guardian */}
              <section>
                <div className="bg-gradient-to-r from-red-600/20 to-black text-white p-3 text-center font-black uppercase tracking-widest mb-6 border border-red-500/30 rounded-lg">
                  Parent's/Guardian's Information
                </div>
                <div className="space-y-6">
                  <div className="grid grid-cols-4 gap-4 items-end">
                    <div className="font-black uppercase text-xs text-red-400">Father's Name</div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[8px] uppercase text-white/70">Last Name</label>
                      <input className="border border-red-500/30 p-2 font-bold bg-white/5 text-white" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[8px] uppercase text-white/70">First Name</label>
                      <input className="border border-red-500/30 p-2 font-bold bg-white/5 text-white" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[8px] uppercase text-white/70">Middle Name</label>
                      <input className="border border-red-500/30 p-2 font-bold bg-white/5 text-white" />
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-4 items-end">
                    <div className="font-black uppercase text-xs text-red-400">Mother's Maiden Name</div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[8px] uppercase text-white/70">Last Name</label>
                      <input className="border border-red-500/30 p-2 font-bold bg-white/5 text-white" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[8px] uppercase text-white/70">First Name</label>
                      <input className="border border-red-500/30 p-2 font-bold bg-white/5 text-white" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[8px] uppercase text-white/70">Middle Name</label>
                      <input className="border border-red-500/30 p-2 font-bold bg-white/5 text-white" />
                    </div>
                  </div>
                </div>
              </section>

              {/* Certification */}
              <div className="pt-10 border-t border-red-500/20 space-y-4">
                <p className="text-center italic font-medium leading-relaxed text-white/80">
                  I hereby certify that the above information given are true and correct to the best of my knowledge and I allow the Department of Education to use my child's details to create and/or update his/her learner profile in the Learner Information System. The information herein shall be treated as confidential in compliance with the Data Privacy Act of 2012.
                </p>
                <div className="grid grid-cols-2 gap-20 pt-10">
                  <div className="border-t border-white/20 text-center pt-2 font-bold uppercase text-[9px] text-white/70">Signature Over Printed Name of Parent/Guardian</div>
                  <div className="border-t border-white/20 text-center pt-2 font-bold uppercase text-[9px] text-white/70">Date</div>
                </div>
              </div>
            </div>

            {/* Form Footer */}
            <div className="p-8 border-t border-red-500/20 flex justify-between items-center bg-gradient-to-r from-red-900/20 to-black">
              <button 
                onClick={onBack} 
                className="px-8 py-3 border-2 border-red-500/50 font-black uppercase hover:bg-red-500/20 transition-all tracking-widest text-sm text-white"
              >
                Cancel
              </button>
              <button 
                onClick={() => { alert('ENROLLMENT DATA CAPTURED. SYSTEM PROCESSING...'); onBack(); }}
                className="px-12 py-3 bg-red-600 text-white font-black uppercase hover:bg-red-700 transition-all tracking-widest shadow-lg hover:shadow-2xl active:translate-y-1"
              >
                Submit Enrollment
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        input::-webkit-calendar-picker-indicator {
          filter: invert(1);
          cursor: pointer;
        }
        select {
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath fill='%23ffffff' d='M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 8px center;
          background-size: 20px;
          padding-right: 28px;
        }
      `}</style>
    </div>
  );
}
