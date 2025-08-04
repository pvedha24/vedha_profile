import { SectionWrapper } from "@/components/section-wrapper";
import { Card, CardContent } from "@/components/ui/card";
import { certifications } from "@/lib/data";
import { MotionWrapper } from "../motion-wrapper";

export function Certifications() {
  return (
    <SectionWrapper id="certifications" title="Certifications" className="bg-muted/30">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
                <MotionWrapper key={cert.name} transition={{ delay: index * 0.1 }}>
                    <Card className="h-full p-6 flex flex-col items-center text-center transition-all duration-300 hover:bg-card hover:shadow-lg hover:scale-105">
                        <div className="mb-4 p-4 bg-primary/10 text-primary rounded-full">
                            <cert.icon className="w-8 h-8" />
                        </div>
                        <h3 className="text-lg font-bold font-headline">{cert.name}</h3>
                        <p className="text-muted-foreground text-sm mt-1">{cert.issuer}</p>
                        <p className="text-xs text-muted-foreground/80 mt-2">{cert.year}</p>
                    </Card>
                </MotionWrapper>
            ))}
        </div>
    </SectionWrapper>
  );
}

