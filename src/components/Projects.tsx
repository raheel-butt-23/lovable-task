import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "A modern e-commerce solution with advanced features like real-time inventory, payment processing, and analytics dashboard.",
      tags: ["React", "Node.js", "PostgreSQL", "Stripe"],
      demoUrl: "#",
      githubUrl: "#"
    },
    {
      title: "Task Management App", 
      description: "Collaborative productivity tool with real-time updates, team management, and advanced project tracking capabilities.",
      tags: ["Vue.js", "Express", "MongoDB", "Socket.io"],
      demoUrl: "#",
      githubUrl: "#"
    },
    {
      title: "AI Content Generator",
      description: "AI-powered tool for generating marketing content, blog posts, and social media content with customizable templates.",
      tags: ["Next.js", "Python", "OpenAI", "TailwindCSS"],
      demoUrl: "#", 
      githubUrl: "#"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-secondary bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A showcase of my recent work and creative solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <Card key={index} className="group hover:shadow-glow-primary transition-all duration-300 border border-border hover:border-primary/50">
              <CardHeader>
                <CardTitle className="text-xl font-semibold group-hover:text-primary transition-colors">
                  {project.title}
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  {project.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag} 
                      className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <Button variant="hero" size="sm" className="flex-1">
                    <ExternalLink size={16} />
                    Demo
                  </Button>
                  <Button variant="outline" size="sm">
                    <Github size={16} />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;