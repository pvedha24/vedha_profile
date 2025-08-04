import { SectionWrapper } from "@/components/section-wrapper";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { projects, githubLink } from "@/lib/data";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Github, MonitorPlay } from "lucide-react";
import { MotionWrapper } from "../motion-wrapper";

export function Projects() {
  return (
    <SectionWrapper id="projects" title="Projects" subtitle="Some of the things I've built.">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <MotionWrapper key={project.title} transition={{ delay: index * 0.1 }}>
            <Card className="h-full flex flex-col overflow-hidden group transition-all duration-300 hover:shadow-lg hover:border-primary/50 hover:scale-105">
              <CardHeader>
                <CardTitle className="font-headline text-xl">{project.title}</CardTitle>
              </CardHeader>
              <CardContent className="p-6 pt-0 flex-grow">
                <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                    {project.techStack.map(tech => (
                        <Badge key={tech} variant="secondary">{tech}</Badge>
                    ))}
                </div>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <div className="flex w-full justify-start gap-2">
                    <Button asChild variant="outline" size="sm">
                        <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                            <Github className="mr-2"/> GitHub
                        </a>
                    </Button>
                    {project.liveLink && (
                        <Button asChild size="sm">
                            <a href={project.liveLink} target="_blank" rel="noopener noreferrer">
                                <MonitorPlay className="mr-2"/> Live Demo
                            </a>
                        </Button>
                    )}
                </div>
              </CardFooter>
            </Card>
          </MotionWrapper>
        ))}
      </div>
    </SectionWrapper>
  );
}
