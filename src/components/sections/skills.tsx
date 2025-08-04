import { SectionWrapper } from "@/components/section-wrapper";
import { Card, CardContent } from "@/components/ui/card";
import { skills } from "@/lib/data";
//import { MotionWrapper } from "../motion-wrapper";
import { MotionWrapper } from "../motion-wrapper";

type SkillCategory = keyof typeof skills;

export function Skills() {
  const skillCategories = Object.keys(skills) as SkillCategory[];

  return (
    <SectionWrapper id="skills" title="Skills & Tools" subtitle="My technical toolbox to build amazing things.">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {skillCategories.map((category, index) => (
          <MotionWrapper key={category} transition={{ delay: index * 0.1 }}>
            <Card className="h-full hover:shadow-primary/20 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold font-headline mb-4 text-primary capitalize">{category}</h3>
                <div className="flex flex-wrap gap-3">
                  {skills[category].map((skill) => (
                    <div key={skill.name} className="flex items-center gap-2 bg-accent p-2 rounded-md text-accent-foreground">
                      <skill.icon className="w-5 h-5" />
                      <span className="font-medium text-sm">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </MotionWrapper>
        ))}
      </div>
    </SectionWrapper>
  );
}
