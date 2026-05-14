import './Skills.css';
import AnimatedSection from './AnimatedSection';

const skillsData = [
  'Java',
  'Spring Boot',
  'React',
  'MySQL',
  'AWS',
  'JavaScript',
  'HTML & CSS',
  'Git & GitHub',
  'JPA',
  'Hibernate',
  'Maven',
  'PostgreSQL',

];

const Skills = () => {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <AnimatedSection>
          <h2 className="section-title">My Skills</h2>
        </AnimatedSection>
        <div className="skills-grid">
          {skillsData.map((skill, index) => (
            <AnimatedSection key={index} className="skill-card glass-card flex-center text-center" delay={`delay-${(index % 3) + 1}`}>
              <h3 className="skill-name" style={{ marginBottom: 0, fontSize: '1.4rem' }}>{skill}</h3>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
