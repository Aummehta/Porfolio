import { motion } from 'framer-motion';
import { resumeData } from '../../data/resume';
import { Code2, Layers, Cpu, Award, FileText } from 'lucide-react';

export function Hero() {
  return (
    <section id="hero" className="relative min-h-[90vh] flex flex-col justify-center py-12 pt-32">
      {/* Background gradients for Light Theme */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-r from-rose-100/50 via-purple-100/50 to-rose-100/50 blur-[100px] rounded-full" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#slate-200_1px,transparent_1px),linear-gradient(to_bottom,#slate-200_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20" />
      </div>

      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Text & CTA */}
          <div className="lg:col-span-7 space-y-6">
            
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-wrap items-center gap-2"
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-mono text-emerald-600 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Available for New Opportunities
              </div>
              <div className="inline-flex items-center px-3 py-1 rounded-full font-mono font-medium tracking-wide bg-slate-100 text-slate-600 border border-slate-200 text-xs shadow-sm">
                Backend Focused
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="space-y-3"
            >
              <div className="text-xs font-mono tracking-widest text-slate-500 uppercase">
                {resumeData.personalInfo.name}
              </div>
              <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
                Building Secure & Scalable <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-600 via-primary to-rose-600">
                  Backend Systems.
                </span>
              </h1>
              <p className="text-slate-600 text-base md:text-lg max-w-xl leading-relaxed pt-2">
                {resumeData.personalInfo.summary}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-3 pt-4"
            >
              <a
                href="#projects"
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-primary text-white font-semibold transition-all hover:bg-primary/90 shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30"
              >
                Explore My Work
              </a>
              <a
                href={resumeData.personalInfo.resumeUrl}
                target="_blank" rel="noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-white text-slate-900 border border-slate-200 font-semibold transition-all hover:bg-slate-50 shadow-sm hover:shadow"
              >
                <FileText className="w-4 h-4 mr-2" />
                Download Resume
              </a>
            </motion.div>
            
            {/* Stat Cards underneath Hero Text */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-8 border-t border-slate-200 mt-8"
            >
              <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-sm text-left">
                <div className="flex items-center gap-1.5 text-xs font-mono text-slate-500 mb-1">
                  <Code2 className="w-3.5 h-3.5 text-primary" />
                  Projects
                </div>
                <div className="text-2xl font-bold font-mono text-slate-900">4+</div>
              </div>
              <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-sm text-left">
                <div className="flex items-center gap-1.5 text-xs font-mono text-slate-500 mb-1">
                  <Layers className="w-3.5 h-3.5 text-primary" />
                  Hackathons
                </div>
                <div className="text-2xl font-bold font-mono text-slate-900">3</div>
              </div>
              <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-sm text-left">
                <div className="flex items-center gap-1.5 text-xs font-mono text-slate-500 mb-1">
                  <Cpu className="w-3.5 h-3.5 text-primary" />
                  Tech Stack
                </div>
                <div className="text-2xl font-bold font-mono text-slate-900">10+</div>
              </div>
              <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-sm text-left">
                <div className="flex items-center gap-1.5 text-xs font-mono text-slate-500 mb-1">
                  <Award className="w-3.5 h-3.5 text-primary" />
                  CGPA
                </div>
                <div className="text-2xl font-bold font-mono text-slate-900">9.13</div>
              </div>
            </motion.div>
            
          </div>

          {/* Right Column: Visual Graphic / Illustration */}
          <div className="lg:col-span-5 hidden lg:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="relative w-full rounded-2xl border border-slate-200 bg-white/50 p-5 backdrop-blur-sm shadow-xl shadow-slate-200/50"
            >
               <div className="border-b border-slate-200 pb-3 mb-4 flex items-center justify-between">
                 <div className="flex gap-1.5">
                   <div className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                   <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                   <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                 </div>
                 <div className="text-[10px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                   backend_architecture.ts
                 </div>
               </div>
               
               <div className="space-y-3">
                 {[
                   { icon: '📱', label: 'Client (React / Angular)', desc: 'Frontend Interface' },
                   { icon: '⚙️', label: 'Node.js / Express API', desc: 'REST Controllers' },
                   { icon: '🔒', label: 'JWT Auth & Zod', desc: 'Security & Validation' },
                   { icon: '🗄️', label: 'PostgreSQL / Prisma', desc: 'Relational Database' },
                 ].map((item, idx) => (
                   <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                     <div className="p-2 bg-white rounded-lg shadow-sm text-lg border border-slate-100">{item.icon}</div>
                     <div>
                       <div className="text-xs font-bold text-slate-900">{item.label}</div>
                       <div className="text-[10px] text-slate-500 font-mono">{item.desc}</div>
                     </div>
                   </div>
                 ))}
               </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
