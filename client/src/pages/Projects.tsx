import { useProjects } from "@/hooks/use-projects";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProjectCard } from "@/components/ProjectCard";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";

export default function Projects() {
  const { data: projects, isLoading } = useProjects();
  const [filter, setFilter] = useState<string>("All");

  // Extract unique tags for filter
  const allTags = ["All", ...Array.from(new Set(projects?.flatMap(p => p.tags || []) || []))];

  const filteredProjects = filter === "All" 
    ? projects 
    : projects?.filter(p => p.tags?.includes(filter));

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-heading font-bold mb-6"
            >
              My Projects
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground text-lg max-w-2xl mx-auto"
            >
              A showcase of my technical projects, experiments, and creative coding endeavors.
            </motion.p>
          </div>

          {/* Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {allTags.map((tag) => (
              <Badge
                key={tag}
                variant={filter === tag ? "default" : "outline"}
                className={`cursor-pointer px-4 py-2 rounded-full text-sm transition-all ${
                  filter === tag ? "shadow-md scale-105" : "hover:bg-muted"
                }`}
                onClick={() => setFilter(tag)}
              >
                {tag}
              </Badge>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {isLoading ? (
              [1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="space-y-4">
                  <Skeleton className="h-48 w-full rounded-2xl" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))
            ) : (
              filteredProjects?.map((project, idx) => (
                <ProjectCard key={project.id} project={project} index={idx} />
              ))
            )}
            
            {!isLoading && filteredProjects?.length === 0 && (
              <div className="col-span-full text-center py-20 text-muted-foreground">
                No projects found for this filter.
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
