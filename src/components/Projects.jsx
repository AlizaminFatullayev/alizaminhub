import { projects } from "../components/data/projects";
import ProjectCard from "./ProjectCard"

const Projects = () => {
  return (
    <div>
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
};

export default Projects;
