"use client";

import { useRef } from 'react';
import { SectionWrapper } from "@/components/section-wrapper";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
//import { Textarea } from "@/components/ui/textarea";
import { Textarea } from '../ui/textarea';
import { Button } from "@/components/ui/button";
import { useToast } from '@/hooks/use-toast';
import { Linkedin, Github, FileText } from 'lucide-react';
import { githubLink, linkedInLink, resumeLink } from '@/lib/data';
import { MotionWrapper } from '../motion-wrapper';

export function Contact() {
    const { toast } = useToast();
    const formRef = useRef<HTMLFormElement>(null);

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const name = formData.get('name') as string;
        const email = formData.get('email') as string;
        const message = formData.get('message') as string;

        if (!name || !email || !message) {
            toast({
                title: "Error",
                description: "Please fill out all fields.",
                variant: "destructive",
            });
            return;
        }

        const subject = encodeURIComponent(`Contact Form Submission from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
        
        window.location.href = `mailto:pvedhadivyasri@gmail.com?subject=${subject}&body=${body}`;

        toast({
            title: "Success",
            description: "Your email client has been opened to send the message.",
        });

        formRef.current?.reset();
    };


  return (
    <SectionWrapper id="contact" title="Contact Me" subtitle="Let's connect! I'm open to new opportunities and collaborations." className="bg-muted/30">
      <div className="grid lg:grid-cols-2 gap-12">
        <MotionWrapper>
            <Card>
            <CardHeader>
                <CardTitle>Get in Touch</CardTitle>
                <CardDescription>Fill out the form below and I'll get back to you as soon as possible.</CardDescription>
            </CardHeader>
            <CardContent>
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" name="name" type="text" placeholder="Your Name" required/>
                </div>
                <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" name="email" type="email" placeholder="your@email.com" required/>
                </div>
                <div>
                    <Label htmlFor="message">Message</Label>
                    <Textarea id="message" name="message" placeholder="Your message here..." required minLength={10}/>
                </div>
                <Button type="submit" className="w-full">
                    Send Message
                </Button>
                </form>
            </CardContent>
            </Card>
        </MotionWrapper>
        <MotionWrapper transition={{ delay: 0.2 }}>
            <div className="space-y-6">
                <h3 className="text-2xl font-bold font-headline text-primary">Or find me here</h3>
                <div className="flex flex-col space-y-4">
                     <a href={linkedInLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                        <div className="p-3 bg-primary/10 rounded-lg text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300"><Linkedin/></div>
                        <span className="font-semibold group-hover:text-primary transition-colors duration-300">LinkedIn</span>
                    </a>
                    <a href={githubLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                        <div className="p-3 bg-primary/10 rounded-lg text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300"><Github/></div>
                         <span className="font-semibold group-hover:text-primary transition-colors duration-300">GitHub</span>
                    </a>
                    <a href={resumeLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                        <div className="p-3 bg-primary/10 rounded-lg text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300"><FileText/></div>
                         <span className="font-semibold group-hover:text-primary transition-colors duration-300">Resume</span>
                    </a>
                </div>
            </div>
        </MotionWrapper>
      </div>
    </SectionWrapper>
  );
}
