import { SectionWrapper } from "@/components/section-wrapper";
import { internships } from "@/lib/data";
import { Briefcase } from "lucide-react";
import { MotionWrapper } from "../motion-wrapper";

export function Experience() {
  return (
    <SectionWrapper id="experience" title="Internship Experience" subtitle="Where I've applied my skills and grown professionally.">
      <div className="relative">
        <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-0.5 h-full bg-border" aria-hidden="true"></div>
        <div className="space-y-12">
          {internships.map((internship, index) => (
            <MotionWrapper key={index}>
              <div className="relative flex items-start group">
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 mt-1.5">
                  <div className="flex items-center justify-center w-8 h-8 bg-background rounded-full border-2 border-primary group-hover:scale-110 transition-transform duration-300">
                    <Briefcase className="w-4 h-4 text-primary" />
                  </div>
                </div>
                <div className="ml-12 md:ml-0 w-full md:w-1/2 md:pr-8 md:text-right">
                  {index % 2 === 0 ? <InternshipCard {...internship} /> : <div className="hidden md:block"></div>}
                </div>
                 <div className="hidden md:block w-1/2 pl-8">
                  {index % 2 !== 0 ? <InternshipCard {...internship} /> : null}
                </div>
                <div className="block md:hidden w-full">
                    <InternshipCard {...internship} />
                </div>
              </div>
            </MotionWrapper>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

function InternshipCard({ role, company, period, description }: typeof internships[0]) {
    return (
        // <div className="p-6 rounded-lg bg-card border hover:shadow-lg hover:border-primary/50 transition-all duration-300">
            <div className="p-6 rounded-lg bg-card border hover:shadow-lg hover:border-primary/50 transition-all duration-300 hover:scale-105">
            <p className="text-sm text-muted-foreground">{period}</p>
            <h3 className="text-xl font-bold font-headline text-primary mt-1">{role}</h3>
            <p className="font-semibold">{company}</p>
            <p className="mt-3 text-muted-foreground text-sm">{description}</p>
        </div>
    );
}
