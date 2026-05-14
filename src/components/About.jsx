import './About.css';
import profile from "../assets/imges/thalapathy1.jpg";
import profile1 from "../assets/imges/thalapathy2.jpg";
import profile3 from "../assets/imges/thalapathy3.jpg";




import AnimatedSection from './AnimatedSection';

const About = () => {
  return (
    <section id="about" className="section about">
      <div className="container">
        <AnimatedSection>
          <h2 className="section-title">About Me</h2>
        </AnimatedSection>
        <AnimatedSection className="about-content glass-card flex-between" delay="delay-1">
          <div className="about-text">
            <p>
              Hello! I'm Manjunath Desai, a passionate Java Full Stack Developer.
              My journey into programming is a bit unique. With a strong background in
              Electrical Engineering, I developed a keen analytical mindset and problem-solving skills.
            </p>
            <p>
              I discovered my true passion in web development, transitioning my skills
              from circuits to building robust, scalable software architectures.
              I love creating efficient back-end systems with Java and Spring Boot, while
              also crafting beautiful, user-friendly front-end experiences with React.
            </p>
          </div>
          <div className="about-image-placeholder">
            {/* Can replace this with a real image later */}
            <div className="avatar">
              <img src={profile3} alt="" style={{
                width: "250px",
                height: "250px",
                objectFit: "cover",
                borderRadius: "100%"
              }} />

            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default About;
