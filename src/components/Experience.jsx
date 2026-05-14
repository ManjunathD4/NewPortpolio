import './Education.css'; // Reusing timeline styles
import AnimatedSection from './AnimatedSection';

const experienceData = [
  {
    id: 1,
    role: 'Software Development Engineer',
    company: 'Creintors Solutions Pvt. Ltd, Belagavi.',
    duration: 'JUL 2024 - NOV 2025',
    description: [
      'Developed and deployed enterprise web applications using ASP.NET, C#, and MS SQL Server serving internal business operations',
      'Improved backend query performance by optimizing stored procedures and adding indexes, reducing average response time by ~35%',
      'Designed and integrated RESTful APIs enabling seamless data exchange between front-end clients',
      'Resolved critical production issues improving system uptime and reliability across 3+ enterprise modules',
      'Collaborated with the product team to translate business requirements into technical specifications and deliver features on schedule'
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <AnimatedSection>
          <h2 className="section-title">Experience</h2>
        </AnimatedSection>
        <div className="timeline">
          {experienceData.map((item, index) => (
            <AnimatedSection key={item.id} className="timeline-item" delay={`delay-${(index % 3) + 1}`}>
              <div className="timeline-dot"></div>
              <div className="timeline-content glass-card">
                <h3 className="degree">{item.role}</h3>
                <h4 className="institution">{item.company}</h4>
                <span className="duration">{item.duration}</span>
                <ul className="description">
                  {Array.isArray(item.description) ? (
                    item.description.map((point, i) => <li key={i}>{point}</li>)
                  ) : (
                    <li>{item.description}</li>
                  )}
                </ul>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
