import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar glass-card">
      <div className="container flex-between">
        <a href="#hero" className="logo">Manjunath</a>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
