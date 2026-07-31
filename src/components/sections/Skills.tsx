import { motion } from 'framer-motion';
import { resumeData } from '../../data/resume';
import { Code2, Server } from 'lucide-react';

export function Skills() {
  return (
    <section id="skills" className="relative py-20 bg-slate-50/50">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <div className="max-w-3xl space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-mono text-primary shadow-sm">
            <Code2 className="w-3.5 h-3.5" />
            <span>Technical Expertise</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-slate-900">
            Tech Stack & Tools
          </h2>
          <p className="text-slate-500 text-base">
            The programming languages, frameworks, and infrastructure tools I use to build scalable systems.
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
                  Core Competencies
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {resumeData.skills.map((skillGroup, index) => {
                const Icon = skillGroup.icon || Server;
                return (
                  <div key={index} className="p-5 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="flex items-center gap-2 mb-4 text-slate-900 font-bold">
                      <div className="p-1.5 bg-white rounded-lg border border-slate-200 text-primary shadow-sm">
                        <Icon className="w-4 h-4" />
                      </div>
                      {skillGroup.category}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skillGroup.items.map((skill, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center px-3 py-1 rounded-full font-medium tracking-wide text-xs font-mono bg-white border border-slate-200 text-slate-600 shadow-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
