import './Hero.css';

const Hero = () => {
  return (
    <section id="hero" className="hero section flex-center">
      <div className="container text-center">
        <h2 className="greeting fade-in">Hi, I'm</h2>
        <h1 className="name fade-in delay-1">Manjunath Desai</h1>
        <h3 className="role fade-in delay-2">
          Java Full Stack Developer<span className="blink-cursor">_</span>
        </h3>
        <p className="tagline fade-in delay-3">Building scalable web applications</p>
        <div className="hero-cta fade-in delay-3">
          <a href="#projects" className="btn btn-primary">View Projects</a>
          <a href="#contact" className="btn btn-secondary">Contact Me</a>
        </div>

        <div className="hero-socials fade-in delay-3">
          <a href="https://github.com/ManjunathD4" target="_blank" rel="noopener noreferrer" className="hero-social-link" aria-label="GitHub">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hero-social-link" aria-label="LinkedIn">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
          </a>
          <a href="https://leetcode.com" target="_blank" rel="noopener noreferrer" className="hero-social-link" aria-label="LeetCode">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
              <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125 2.536 5.312 5.312 0 0 0 1.94 3.44l2.1 1.751c1.47 1.223 3.525 1.258 5.032.08l4.496-3.504a1.373 1.373 0 0 0 .151-2.09l-3.116-3.336a1.372 1.372 0 0 0-2.09.151l-2.062 2.684a1.373 1.373 0 0 1-2.18-.088l-.513-.673a1.373 1.373 0 0 1 .088-2.18l3.197-2.488 2.502-2.678a1.372 1.372 0 0 0-.151-2.091l-4.496-3.504a1.374 1.374 0 0 0-.486-.226zm-2.067 15.688l-4.496 3.504a2.564 2.564 0 0 1-3.21-.05l-2.1-1.75a2.565 2.565 0 0 1-.926-1.642 2.565 2.565 0 0 1 .06-1.218 2.527 2.527 0 0 1 .581-1.01l3.854-4.126 5.406-5.788 3.535 2.756-2.502 2.678-3.197 2.488a4.12 4.12 0 0 0-.263 6.54l.513.673a4.12 4.12 0 0 0 6.54.263l2.062-2.684 2.122 2.274-4.496 3.504z" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
