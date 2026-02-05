import { ExternalLink, Github, Code2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { type Project } from "@shared/schema";
import { motion } from "framer-motion";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card className="group overflow-hidden border-border/50 bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 h-full flex flex-col">
        <div className="relative aspect-video overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <img 
            src={project.imageUrl} 
            alt={project.title}
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 ease-out"
          />
        </div>
        
        <CardHeader className="space-y-2">
          <div className="flex justify-between items-start">
            <h3 className="font-heading font-bold text-xl line-clamp-1">{project.title}</h3>
            {project.isFeatured && (
              <Badge variant="secondary" className="text-xs bg-primary/10 text-primary border-primary/20">
                Featured
              </Badge>
            )}
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            {project.tags?.map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs font-normal">
                {tag}
              </Badge>
            ))}
          </div>
        </CardHeader>

        <CardContent className="flex-grow">
          <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
            {project.description}
          </p>
        </CardContent>

        <CardFooter className="flex gap-3 pt-4">
          {project.projectUrl && (
            <Button size="sm" className="flex-1 gap-2 group/btn" asChild>
              <a href={project.projectUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                Live Demo
              </a>
            </Button>
          )}
          {project.repoUrl && (
            <Button size="sm" variant="outline" className="flex-1 gap-2" asChild>
              <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4" />
                Code
              </a>
            </Button>
          )}
          {!project.projectUrl && !project.repoUrl && (
             <Button size="sm" variant="ghost" disabled className="w-full gap-2 opacity-50">
               <Code2 className="h-4 w-4" />
               Coming Soon
             </Button>
          )}
        </CardFooter>
      </Card>
    </motion.div>
  );
}
