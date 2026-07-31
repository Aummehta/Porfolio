import { motion } from 'framer-motion';
import { Mail, MessageSquare } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from '../ui/Icons';
import { resumeData } from '../../data/resume';

export function Contact() {
  return (
    <section id="contact" className="relative py-20 bg-slate-50/50">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <div className="max-w-3xl space-y-3 mb-12 mx-auto text-center">
          <div className="inline-flex items-center justify-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-mono text-primary shadow-sm mx-auto">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-slate-900">
            Let's Work Together
          </h2>
          <p className="text-slate-500 text-base max-w-xl mx-auto">
            I'm actively looking for new backend engineering roles. Whether you have an opportunity or just want to say hi, my inbox is always open!
          </p>
        </div>

        <div className="flex justify-center">
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-2xl border border-slate-200 bg-white p-8 sm:p-12 shadow-sm hover:shadow-md transition-shadow text-center max-w-2xl w-full"
          >
            <div className="w-16 h-16 bg-primary/10 rounded-2xl border border-primary/20 flex items-center justify-center mx-auto mb-6 text-primary shadow-sm">
              <Mail className="w-8 h-8" />
            </div>
            
            <h3 className="text-2xl font-bold text-slate-900 mb-2">
              Send me a message
            </h3>
            
            <p className="text-slate-600 mb-8 font-mono text-sm">
              {resumeData.personalInfo.email}
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={`mailto:${resumeData.personalInfo.email}`}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-lg bg-primary text-white font-semibold transition-all hover:bg-primary/90 shadow-md hover:shadow-lg hover:-translate-y-0.5"
              >
                Say Hello
              </a>
              <div className="flex items-center gap-3">
                <a
                  href={resumeData.personalInfo.socials.linkedin}
                  target="_blank" rel="noreferrer"
                  className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-600 hover:text-primary hover:bg-white transition-all shadow-sm"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="w-5 h-5" />
                </a>
                <a
                  href={resumeData.personalInfo.socials.github}
                  target="_blank" rel="noreferrer"
                  className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-white transition-all shadow-sm"
                  aria-label="GitHub"
                >
                  <GithubIcon className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
