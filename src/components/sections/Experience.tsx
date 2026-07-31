import { motion } from 'framer-motion';
import { resumeData } from '../../data/resume';
import { Briefcase, GraduationCap, CheckCircle2 } from 'lucide-react';

export function Experience() {
  return (
    <section id="experience" className="relative py-20 bg-slate-50/50">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <div className="max-w-3xl space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-mono text-primary shadow-sm">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Professional Journey</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-slate-900">
            Experience & Education
          </h2>
          <p className="text-slate-500 text-base">
            My professional background, internships, and academic foundation.
          </p>
        </div>

        <div className="space-y-8">
          {/* Experience Section */}
          {resumeData.experience.map((exp, index) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6 border-b border-slate-100 pb-4">
                <div className="space-y-1">
                  <h3 className="text-slate-900 font-bold text-xl tracking-tight">
                    {exp.company}
                  </h3>
                  <p className="text-sm font-mono text-slate-500">
                    {exp.role}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-700 bg-slate-100 border border-slate-200">
                    {exp.duration}
                  </span>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6 p-4 rounded-xl bg-slate-50 border border-slate-100">
                <div className="flex items-center gap-1.5 text-xs font-mono text-primary mb-2 font-medium">
                  <Briefcase className="w-4 h-4" />
                  Role Overview
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {exp.description}
                </p>
              </div>

              {/* Responsibilities */}
              <div className="mb-6 space-y-3">
                <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-600 font-medium">
                  <CheckCircle2 className="w-4 h-4" />
                  Key Contributions
                </div>
                <ul className="space-y-2 text-sm text-slate-600">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="pt-5 border-t border-slate-100">
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center px-3 py-1 rounded-full font-medium tracking-wide text-xs font-mono bg-slate-50 border border-slate-200 text-slate-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}

          {/* Education Section */}
          {resumeData.education.map((edu, index) => (
            <motion.article
              key={`edu-${edu.id}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (resumeData.experience.length + index) * 0.1 }}
              className="relative rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow mt-12"
            >
              <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6 border-b border-slate-100 pb-4">
                <div className="space-y-1">
                  <h3 className="text-slate-900 font-bold text-xl tracking-tight">
                    {edu.institution}
                  </h3>
                  <p className="text-sm font-mono text-slate-500">
                    {edu.degree}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-700 bg-slate-100 border border-slate-200">
                    {edu.duration}
                  </span>
                </div>
              </div>

              <div className="mb-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                <div className="flex items-center gap-1.5 text-xs font-mono text-primary mb-2 font-medium">
                  <GraduationCap className="w-4 h-4" />
                  Academic Focus
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {edu.description}
                </p>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <span className="text-sm font-semibold text-slate-900 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
                  CGPA: {edu.cgpa}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
