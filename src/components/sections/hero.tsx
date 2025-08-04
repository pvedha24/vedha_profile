"use client";

import { Button } from "@/components/ui/button";
import { ArrowDown, FileText } from "lucide-react";
import { professionalName, professionalTitle, resumeLink } from "@/lib/data";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section id="hero" className="relative h-screen flex items-center justify-center text-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-background" />
        <motion.div 
            className="absolute top-[10%] left-[10%] w-48 h-48 bg-primary/20 rounded-full filter blur-3xl opacity-50"
            animate={{
                x: [0, 100, 0, -100, 0],
                y: [0, 50, 100, 50, 0],
                scale: [1, 1.2, 1, 0.8, 1]
            }}
            transition={{
                duration: 20,
                repeat: Infinity,
                repeatType: 'reverse'
            }}
        />
        <motion.div 
            className="absolute bottom-[10%] right-[10%] w-64 h-64 bg-accent/20 rounded-full filter blur-3xl opacity-50"
            animate={{
                x: [0, -100, 0, 100, 0],
                y: [0, -50, -100, -50, 0],
                scale: [1, 0.8, 1, 1.2, 1]
            }}
            transition={{
                duration: 25,
                repeat: Infinity,
                repeatType: 'reverse'
            }}
        />
         <motion.div 
            className="absolute top-[20%] right-[20%] w-32 h-32 bg-secondary/20 rounded-full filter blur-2xl opacity-40"
            animate={{
                x: [0, 50, 0, -50, 0],
                y: [0, 25, 50, 25, 0],
                scale: [1, 1.1, 1, 0.9, 1]
            }}
            transition={{
                duration: 15,
                repeat: Infinity,
                repeatType: 'reverse'
            }}
        />
      </div>

      <div className="relative z-10 p-4">
        <motion.h1 
          className="text-4xl sm:text-5xl md:text-7xl font-bold font-headline tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-foreground"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {professionalName}
        </motion.h1>
        <motion.p 
          className="mt-4 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {professionalTitle}
        </motion.p>
        <motion.div 
          className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Button size="lg" asChild>
            <a href={resumeLink} target="_blank" rel="noopener noreferrer">
              <FileText className="mr-2 h-5 w-5" />
              View Resume
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href="#contact">
              <ArrowDown className="mr-2 h-5 w-5" />
              Connect with Me
            </a>
          </Button>
        </motion.div>
      </div>
      
       <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <a href="#about" aria-label="Scroll to about section">
          <div className="w-6 h-10 border-2 border-foreground rounded-full flex justify-center items-start p-1">
            <motion.div
              className="w-1 h-2 bg-foreground rounded-full"
              animate={{ y: [0, 16, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
            />
          </div>
        </a>
      </motion.div>
    </section>
  );
}
