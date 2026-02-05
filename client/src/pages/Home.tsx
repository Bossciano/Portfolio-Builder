import { useProjects } from "@/hooks/use-projects";
import { useSkills } from "@/hooks/use-skills";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProjectCard } from "@/components/ProjectCard";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code, Layout, Server, Database, Smartphone } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { data: projects, isLoading: projectsLoading } = useProjects();
  const { data: skills, isLoading: skillsLoading } = useSkills();

  const featuredProjects = projects?.filter(p => p.isFeatured).slice(0, 2) || [];
  
  // Categorize skills
  const categorizedSkills = skills?.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, typeof skills>);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 right-0 -z-10 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[100px] animate-float opacity-50" />
        <div className="absolute bottom-0 left-0 -z-10 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[80px] animate-float opacity-30" style={{ animationDelay: '2s' }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center lg:text-left">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-primary font-bold tracking-wide uppercase text-sm mb-4">Software Developer</h2>
              <h1 className="text-5xl lg:text-7xl font-heading font-bold tracking-tight mb-6">
                Creating digital <br />
                <span className="text-gradient">masterpieces</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                I build accessible, pixel-perfect, and performant web experiences. 
                Passionate about connecting people through technology.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/projects">
                  <Button size="lg" className="rounded-full px-8 text-base">
                    View Work
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="rounded-full px-8 text-base">
                    Contact Me
                  </Button>
                </Link>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative hidden lg:block"
            >
              <div className="relative z-10 grid grid-cols-2 gap-4">
                {/* Hero scenic mountain landscape */}
                <div className="space-y-4 translate-y-8">
                   <img 
                    src="https://images.unsplash.com/photo-1555099962-4199c345e5dd?w=800&q=80" 
                    alt="Coding" 
                    className="rounded-2xl shadow-2xl object-cover h-64 w-full transform hover:scale-105 transition-transform duration-500"
                  />
                  <div className="bg-card p-6 rounded-2xl shadow-xl border border-border/50 backdrop-blur-sm">
                    <Code className="w-8 h-8 text-primary mb-2" />
                    <h3 className="font-bold">Clean Code</h3>
                    <p className="text-xs text-muted-foreground mt-1">Written with best practices in mind</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-card p-6 rounded-2xl shadow-xl border border-border/50 backdrop-blur-sm">
                    <Layout className="w-8 h-8 text-blue-500 mb-2" />
                    <h3 className="font-bold">Responsive</h3>
                    <p className="text-xs text-muted-foreground mt-1">Looks great on every device</p>
                  </div>
                  {/* Technology setup */}
                   <img 
                    src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80" 
                    alt="Workspace" 
                    className="rounded-2xl shadow-2xl object-cover h-64 w-full transform hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Technical Skills</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A comprehensive toolkit for building modern applications.
            </p>
          </div>

          {skillsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map(i => (
                <Skeleton key={i} className="h-64 rounded-xl" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {Object.entries(categorizedSkills || {}).map(([category, items], idx) => (
                <motion.div 
                  key={category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-card rounded-2xl p-6 shadow-sm border border-border hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
                      {category === "Frontend" && <Layout className="w-5 h-5" />}
                      {category === "Backend" && <Server className="w-5 h-5" />}
                      {category === "Tools" && <Database className="w-5 h-5" />}
                      {category !== "Frontend" && category !== "Backend" && category !== "Tools" && <Code className="w-5 h-5" />}
                    </div>
                    <h3 className="text-xl font-bold">{category}</h3>
                  </div>
                  <div className="space-y-4">
                    {items.map((skill) => (
                      <div key={skill.id} className="group">
                        <div className="flex justify-between text-sm mb-1.5 font-medium">
                          <span>{skill.name}</span>
                          <span className="text-muted-foreground">{skill.proficiency}%</span>
                        </div>
                        <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.proficiency}%` }}
                            transition={{ duration: 1, delay: 0.2 }}
                            className="h-full bg-primary rounded-full"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Featured Work</h2>
              <p className="text-muted-foreground">Some of my best projects.</p>
            </div>
            <Link href="/projects">
              <Button variant="ghost" className="gap-2 group">
                View All <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projectsLoading ? (
              [1, 2].map((n) => <Skeleton key={n} className="h-[400px] w-full rounded-2xl" />)
            ) : (
              featuredProjects.map((project, idx) => (
                <ProjectCard key={project.id} project={project} index={idx} />
              ))
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">Have a project in mind?</h2>
          <p className="text-primary-foreground/80 text-lg mb-10 max-w-2xl mx-auto">
            Let's work together to create something amazing. I'm currently available for freelance projects.
          </p>
          <Link href="/contact">
            <Button size="lg" variant="secondary" className="rounded-full px-8 text-primary font-bold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">
              Start a Conversation
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
