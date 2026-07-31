import { motion } from 'framer-motion';
import { resumeData } from '../../data/resume';
import { User, Award, CheckCircle2 } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="relative py-20 bg-slate-50/50">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <div className="max-w-3xl space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-mono text-primary shadow-sm">
            <User className="w-3.5 h-3.5" />
            <span>Personal Overview</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-slate-900">
            About Me
          </h2>
          <p className="text-slate-500 text-base">
            My background, objectives, and notable achievements.
          </p>
        </div>

        <div className="space-y-8">
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6 border-b border-slate-100 pb-4">
              <div className="space-y-1">
                <h3 className="text-slate-900 font-bold text-xl tracking-tight">
                  Backend-focused Software Engineer
                </h3>
              </div>
            </div>

            <div className="mb-6 p-4 rounded-xl bg-slate-50 border border-slate-100">
              <div className="flex items-center gap-1.5 text-xs font-mono text-primary mb-2 font-medium">
                <User className="w-4 h-4" />
                Executive Summary
              </div>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                {resumeData.about.summary}
              </p>
              <p className="text-sm text-slate-600 leading-relaxed font-medium">
                {resumeData.about.objective}
              </p>
            </div>

            {resumeData.achievements && resumeData.achievements.length > 0 && (
              <div className="mb-6 space-y-3">
                <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-600 font-medium">
                  <Award className="w-4 h-4" />
                  Key Achievements
                </div>
                <ul className="space-y-2 text-sm text-slate-600">
                  {resumeData.achievements.map((achievement, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {resumeData.certifications && resumeData.certifications.length > 0 && (
              <div className="pt-5 border-t border-slate-100">
                <div className="flex items-center gap-1.5 text-xs font-mono text-slate-500 mb-3">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  Certifications
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {resumeData.certifications.map((cert, i) => (
                    <div key={`cert-${i}`} className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <div className="text-sm font-bold text-slate-900">{cert.name}</div>
                      <div className="text-xs font-mono text-slate-500 mt-1">{cert.issuer} ({cert.date})</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.article>
        </div>
      </div>
    </section>
  );
}
