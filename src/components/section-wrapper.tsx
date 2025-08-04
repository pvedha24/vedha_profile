import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { MotionWrapper } from "./motion-wrapper";
//import { MotionWrapper } from "./motion-wrapper";

interface SectionWrapperProps {
  children: ReactNode;
  id: string;
  className?: string;
  title?: string;
  subtitle?: string;
}

export function SectionWrapper({
  children,
  id,
  className,
  title,
  subtitle,
}: SectionWrapperProps) {
  return (
    <section id={id} className={cn("py-16 md:py-24", className)}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {title && (
          <MotionWrapper>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary tracking-tight">
                {title}
              </h2>
              {subtitle && (
                <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
                  {subtitle}
                </p>
              )}
            </div>
          </MotionWrapper>
        )}
        {children}
      </div>
    </section>
  );
}
