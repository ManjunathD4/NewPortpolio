import './Education.css';
import AnimatedSection from './AnimatedSection';

const educationData = [
  {
    id: 1,
    degree: 'Bachelor of Technology in Electrical and Electronics Engineering',
    institution: 'KLE Dr MS Sheshgiri College of Engineering and Technology, Belagavi',
    duration: '2019 - 2023',
    description: 'Graduated with a CGPA of 7.74/10',
  },
  {
    id: 2,
    degree: 'Pre University College',
    institution: 'Jain College Belagavi',
    duration: '2017 - 2019',
    description: 'Completed higher secondary education with 82%.',
  },
  {
    id: 3,
    degree: 'S.S.L.C',
    institution: 'G.A High School Belagavi',
    duration: '2016 - 2017',
    description: 'Completed secondary education with 92%.',
  }
];

const Education = () => {
  return (
    <section id="education" className="section education">
      <div className="container">
        <AnimatedSection>
          <h2 className="section-title">Education</h2>
        </AnimatedSection>
        <div className="timeline">
          {educationData.map((item, index) => (
            <AnimatedSection key={item.id} className="timeline-item" delay={`delay-${(index % 3) + 1}`}>
              <div className="timeline-dot"></div>
              <div className="timeline-content glass-card">
                <h3 className="degree">{item.degree}</h3>
                <h4 className="institution">{item.institution}</h4>
                <span className="duration">{item.duration}</span>
                <p className="description">{item.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
