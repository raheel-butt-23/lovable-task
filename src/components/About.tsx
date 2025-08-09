const About = () => {
  return (
    <section id="about" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-secondary bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="text-lg text-muted-foreground space-y-6 leading-relaxed">
            <p>
              I'm a passionate developer who loves creating digital experiences that combine 
              beautiful design with powerful functionality. With a keen eye for detail and 
              a drive for innovation, I bring ideas to life through code.
            </p>
            <p>
              My journey in development has led me to specialize in modern web technologies, 
              always staying at the forefront of the latest trends and best practices. 
              I believe in the power of clean code and user-centered design.
            </p>
            <p>
              When I'm not coding, you can find me exploring new technologies, contributing 
              to open source projects, or sharing knowledge with the developer community.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;