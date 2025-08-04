import { SectionWrapper } from "@/components/section-wrapper";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { education } from "@/lib/data";
import { GraduationCap } from "lucide-react";
import { MotionWrapper } from "../motion-wrapper";
import Image from "next/image";

interface AboutProps {
  aboutMe: string;
}

export function About({ aboutMe }: AboutProps) {
  return (
    <SectionWrapper id="about" title="About Me">
      <div className="grid md:grid-cols-3 gap-8 md:gap-12 items-center">
        <MotionWrapper className="md:col-span-1 flex justify-center">
            <div className="relative w-64 h-64">
                 <Image
                    src="/vedha-photo.jpeg"
                    alt="Vedha Divya Sri P"
                    data-ai-hint="profile picture"
                    width={256}
                    height={256}
                    className="rounded-full object-cover border-4 border-primary/20 shadow-lg"
                 />
                 <div className="absolute inset-0 rounded-full border-4 border-primary animate-pulse opacity-20"></div>
            </div>
        </MotionWrapper>
        <MotionWrapper className="md:col-span-2" transition={{ delay: 0.2 }}>
            <p className="text-lg text-muted-foreground leading-relaxed">
                {aboutMe}
            </p>
        </MotionWrapper>
      </div>

      <div className="mt-24">
        <MotionWrapper transition={{ delay: 0.4 }}>
            <h3 className="text-2xl font-bold font-headline text-center mb-8 text-primary">Education</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {education.map((edu, index) => (
                <Card key={index} className="bg-card/50 hover:bg-card hover:shadow-lg transition-all duration-300 hover:scale-105">
                <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                        <GraduationCap className="w-8 h-8 text-primary" />
                        <span className="text-xl font-headline">{edu.degree}</span>
                    </CardTitle>
                    <CardDescription>{edu.institution}</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex justify-between items-center text-sm text-muted-foreground">
                    <span>{edu.period}</span>
                    <span className="font-semibold text-primary">{edu.grade}</span>
                    </div>
                </CardContent>
                </Card>
            ))}
            </div>
        </MotionWrapper>
      </div>
    </SectionWrapper>
  );
}
