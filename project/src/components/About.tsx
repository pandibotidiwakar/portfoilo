import React from 'react';
import { Code, Lightbulb, Users, Target } from 'lucide-react';

const About: React.FC = () => {
  const highlights = [
    {
      icon: Code,
      title: "Clean Code",
      description: "Writing maintainable, scalable, and efficient code following best practices."
    },
    {
      icon: Lightbulb,
      title: "Problem Solving",
      description: "Analytical thinking and creative solutions to complex technical challenges."
    },
    {
      icon: Users,
      title: "Team Player",
      description: "Collaborative mindset with excellent communication and teamwork skills."
    },
    {
      icon: Target,
      title: "Goal Oriented",
      description: "Focused on delivering results and continuously learning new technologies."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            About Me
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            I'm a passionate software engineering fresher with a strong foundation in 
            computer science and a desire to create impactful solutions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              My Journey
            </h3>
            <div className="space-y-4 text-gray-600">
              <p>
                I recently graduated with a Bachelor's degree in Computer Science, where I 
                developed a strong foundation in programming, algorithms, and software design 
                principles. Throughout my academic journey, I've worked on various projects 
                that have enhanced my technical skills and problem-solving abilities.
              </p>
              <p>
                I'm particularly interested in full-stack development, with experience in 
                modern web technologies like React, Node.js, and databases. I believe in 
                writing clean, maintainable code and following industry best practices.
              </p>
              <p>
                As a fresher, I'm eager to contribute to meaningful projects, learn from 
                experienced developers, and grow my skills in a collaborative environment. 
                I'm always excited to take on new challenges and expand my knowledge.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((highlight, index) => {
              const IconComponent = highlight.icon;
              return (
                <div
                  key={index}
                  className="bg-gray-50 p-6 rounded-lg hover:shadow-md transition-shadow duration-200"
                >
                  <div className="text-blue-600 mb-4">
                    <IconComponent size={32} />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">
                    {highlight.title}
                  </h4>
                  <p className="text-gray-600 text-sm">
                    {highlight.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;