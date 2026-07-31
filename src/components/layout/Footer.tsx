import { resumeData } from '../../data/resume';

export function Footer() {
  return (
    <footer className="bg-background border-t border-border py-12">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between">
        <div className="mb-4 md:mb-0">
          <p className="text-muted-foreground text-sm">
            &copy; {new Date().getFullYear()} {resumeData.personalInfo.name}. All rights reserved.
          </p>
        </div>
        
        <div className="flex space-x-6">
          <a href={resumeData.personalInfo.socials.github} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
            GitHub
          </a>
          <a href={resumeData.personalInfo.socials.linkedin} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
