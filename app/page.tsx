"use client";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Download } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const projects = [
  {
  title: "Adaptive Transfer Learning Framework for Multilingual Speech Recognition",
  tech: "Python • Deep Learning • Transfer Learning • NLP • Speech Processing",
  desc: "Developed a deep learning framework that leverages transfer learning to improve multilingual speech recognition accuracy across low-resource languages.",
  link: "https://github.com/Suryanshu02/-Adaptive-Transfer-Learning-Framework-for-Multilingual-Speech-Recognition-",
  },

  {
    title: "Power BI Dashboard",
    tech: "Power BI • Data Analytics",
    desc: "Interactive dashboard with KPI insights.",
    link: "https://github.com/Suryanshu02/powerbi",
    image: "/public/e-commerce.png"
  },
];

export default function Portfolio() {
  return (
    <div className="bg-slate-950 text-white min-h-screen font-sans">

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 py-24 text-center">
        <motion.h1 initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-5xl md:text-6xl font-bold">
          Suryansh Salaria
        </motion.h1>
        <p className="text-xl mt-6 text-slate-300">AI & Data Science Engineer • Flutter Developer</p>
        <p className="max-w-2xl mx-auto mt-6 text-slate-400">
          Final year B.Tech student passionate about AI agents, mobile apps & data‑driven solutions.
        </p>

        <div className="flex justify-center gap-4 mt-10 flex-wrap">
          <a href="https://github.com/Suryanshu02" target="_blank">
            <Button className="rounded-2xl"><Github className="mr-2"/>GitHub</Button>
          </a>
          <a href="https://www.linkedin.com/in/suryansh02salaria" target="_blank">
            <Button className="rounded-2xl"><Linkedin className="mr-2"/>LinkedIn</Button>
          </a>
          <a href="mailto:salariasuryansh@gmail.com">
            <Button className="rounded-2xl"><Mail className="mr-2"/>Contact</Button>
          </a>
          <a href="/resume.pdf" target="_blank">
            <Button className="rounded-2xl"><Download className="mr-2"/>Resume</Button>
          </a>
        </div>
      </section>

      {/* SKILLS */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-10 text-center">Skills</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            ["Python","SQL","Dart","Java"],
            ["Machine Learning","Deep Learning","NLP","Computer Vision"],
            ["Power BI","Pandas","FastAPI","Git"],
            ["Flutter","Firebase","UI/UX","API Integration"]
          ].map((group,i)=> (
            <Card key={i} className="bg-slate-900 border-slate-800">
              <CardContent className="p-6 space-y-2">
                {group.map(skill => (<p key={skill} className="text-slate-300">• {skill}</p>))}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-10 text-center">Projects</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((p,i)=> (
            <motion.div key={i} whileHover={{ scale:1.03 }}>
              <Card className="bg-slate-900 border-slate-800 h-full">
                <CardContent className="p-6">
                  <img src={p.image} alt={p.title} className="rounded-xl mb-4" />
                  <h3 className="text-2xl font-semibold">{p.title}</h3>
                  <p className="text-sm text-slate-400 mt-2">{p.tech}</p>
                  <p className="mt-4 text-slate-300">{p.desc}</p>
                  <a href={p.link} target="_blank">
                    <Button className="mt-6 rounded-2xl">View Project</Button>
                  </a>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="text-center py-20">
        <h2 className="text-3xl font-bold">Let's Connect</h2>
        <p className="text-slate-400 mt-4">Open to internships & full‑time roles</p>
        <a href="mailto:salariasuryansh@gmail.com">
          <Button className="mt-8 rounded-2xl">Email Me</Button>
        </a>
      </section>

      <footer className="text-center py-6 text-slate-500 text-sm">© 2026 Suryansh Salaria</footer>
    </div>
  );
}
