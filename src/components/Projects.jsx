import './Education.css';
import './Projects.css';
import AnimatedSection from './AnimatedSection';

const projectsData = [
  {
    id: 1,
    title: 'Money Manager',
    description: [' Built end-to-end financial management app to track income, expenses, and transactions with real-time UI updates ',
      'Designed scalable REST APIs in Spring Boot with full CRUD, authentication logic, and structured data handling',
      'Configured dual-database support — MySQL for local dev, PostgreSQL for production — with seamless environment switching',
      'Tested all API endpoints via Postman; integrated frontend-backend flow with dynamic ReactJS components'],
    techStack: ['Spring Boot', 'React', 'REST API', 'MySQL', 'PostgreSQL'],
    link: 'http://172.232.109.234',
  },
  // {
  //   id: 2,
  //   title: 'E-commerce Website',
  //   description: 'A comprehensive online store featuring product catalogs, shopping cart, user profiles, and secure checkout flow.',
  //   techStack: ['Java Servlet', 'MySQL', 'JSP', 'HTML/CSS'],
  //   link: '#',
  // }
];

const Projects = () => {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <AnimatedSection>
          <h2 className="section-title">Featured Projects</h2>
        </AnimatedSection>
        <div className="timeline">
          {projectsData.map((project, index) => (
            <AnimatedSection key={project.id} className="timeline-item" delay={`delay-${(index % 3) + 1}`}>
              <div className="timeline-dot"></div>
              <div className="timeline-content project-card glass-card">
                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>

                  <ul className="project-desc">
                    {Array.isArray(project.description) ? (
                      project.description.map((point, i) => <li key={i}>{point}</li>)
                    ) : (
                      <li>{project.description}</li>
                    )}
                  </ul>

                  <div className="tech-stack">
                    {project.techStack.map((tech, idx) => (
                      <span key={idx} className="tech-badge">{tech}</span>
                    ))}
                  </div>
                  <a href={project.link} className="btn btn-secondary project-link">View Project</a>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
