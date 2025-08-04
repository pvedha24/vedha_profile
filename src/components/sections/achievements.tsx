import { SectionWrapper } from "@/components/section-wrapper";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { achievements, competitiveProgramming } from "@/lib/data";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";
import { MotionWrapper } from "../motion-wrapper";

export function Achievements() {
  return (
    <SectionWrapper id="achievements" title="More About Me">
        <div className="grid lg:grid-cols-2 gap-12">
            <div>
                <h3 className="text-2xl font-bold font-headline text-center mb-8 text-primary">Achievements</h3>
                <div className="space-y-4">
                    {achievements.map((item, index) => (
                        <MotionWrapper key={item.title} transition={{ delay: index * 0.1 }}>
                             <Card className="p-4 flex items-center gap-4 hover:bg-accent transition-colors duration-300">
                                <div className="p-3 bg-primary/10 rounded-lg text-primary">
                                    <item.icon className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-semibold">{item.title}</h4>
                                    <p className="text-sm text-muted-foreground">{item.description}</p>
                                </div>
                            </Card>
                        </MotionWrapper>
                    ))}
                </div>
            </div>
            <div>
                 <h3 className="text-2xl font-bold font-headline text-center mb-8 text-primary">Competitive Programming</h3>
                <div className="space-y-4">
                    {competitiveProgramming.map((item, index) => (
                        <MotionWrapper key={item.platform} transition={{ delay: index * 0.1 }}>
                            <Card className="p-4 hover:bg-accent transition-colors duration-300">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 bg-primary/10 rounded-lg text-primary">
                                            <item.icon className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold">{item.platform}</h4>
                                            <p className="text-sm text-muted-foreground">{item.stats}</p>
                                        </div>
                                    </div>
                                    <Button asChild variant="ghost" size="icon">
                                        <a href={item.link} target="_blank" rel="noopener noreferrer">
                                            <ArrowRight />
                                        </a>
                                    </Button>
                                </div>
                            </Card>
                        </MotionWrapper>
                    ))}
                </div>
            </div>
        </div>
    </SectionWrapper>
  );
}
