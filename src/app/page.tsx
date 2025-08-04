import { Header } from '@/components/header';
import { Hero } from '@/components/sections/hero';
import { About } from '@/components/sections/about';
import { Skills } from '@/components/sections/skills';
import { Experience } from '@/components/sections/experience';
import { Projects } from '@/components/sections/projects';
import { Certifications } from '@/components/sections/certifications';
import { Achievements } from '@/components/sections/achievements';
//import { Contact } from '@/components/sections/contact';
import { Contact } from '@/components/sections/contact';
import { Footer } from '@/components/footer';

export default async function Home() {
  const aboutMeSection = "As a B.Tech student in Computer Science and Business Systems at Sri Eshwar College of Engineering, I bring a strong foundation in both technical and business principles, reflected in my 8.21 CGPA. My skill set is diverse, covering languages like C++, Python, and JavaScript, and core concepts such as Data Structures, Algorithms, and Object-Oriented Programming. I have hands-on experience with cloud technologies, particularly AWS services like S3, EC2, and IAM, and I am proficient in web development using the MERN stack and Vue.js. My practical experience is demonstrated through projects like a full-stack Expense Tracker and a data-driven agricultural insights tool, CROPI TECH, alongside a successful AWS cloud deployment project.";

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <About aboutMe={aboutMeSection} />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
