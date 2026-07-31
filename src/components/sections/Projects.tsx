import { motion } from 'framer-motion';
import { resumeData } from '../../data/resume';
import { Layers, ExternalLink, CircleAlert, CheckCircle2, Cpu } from 'lucide-react';
import { GithubIcon } from '../ui/Icons';

export function Projects() {
  return (
    <section id="projects" className="relative py-20 bg-slate-50/50">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <div className="max-w-3xl space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-mono text-primary shadow-sm">
            <Layers className="w-3.5 h-3.5" />
            <span>Architecture & Case Studies</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-slate-900">
            Featured Systems & Projects
          </h2>
          <p className="text-slate-500 text-base">
            Detailed engineering breakdowns of my full-stack applications, robust backends, and AI integrations.
          </p>
        </div>

        <div className="space-y-8">
          {resumeData.projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-slate-100 pb-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-slate-900 font-bold text-xl tracking-tight">
                      {project.title}
                    </h3>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank" rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-all"
                    >
                      <GithubIcon className="w-4 h-4" />
                      View Code
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank" rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-primary hover:bg-primary/90 transition-all shadow-sm"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>

              {/* Description / Problem Statement */}
              <div className="mb-6 p-4 rounded-xl bg-slate-50 border border-slate-100">
                <div className="flex items-center gap-1.5 text-xs font-mono text-primary mb-2 font-medium">
                  <CircleAlert className="w-4 h-4" />
                  Project Overview
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Architecture Details */}
              <div className="mb-6 space-y-3">
                <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-600 font-medium">
                  <CheckCircle2 className="w-4 h-4" />
                  Engineering Highlights
                </div>
                <ul className="space-y-2 text-sm text-slate-600">
                  {project.engineeringHighlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="pt-5 border-t border-slate-100">
                <div className="flex items-center gap-1.5 text-xs font-mono text-slate-500 mb-3">
                  <Cpu className="w-4 h-4 text-primary" />
                  Tech Stack
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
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
        </div>
      </div>
    </section>
  );
}
