export default function Training() {
  const trainingCourses = [
    "AI & Machine Learning",
    "Natural Language Processing",
    "Computer Vision & Deep Learning",
    "AI Ethics & Responsible AI",
    "Quality Control/ Assurance",
    "Test Process Consulting",
    "Business Intelligence Tools",
    "Microsoft.Net",
    "Business Analyst",
    "DuckCreek",
    "Guidewire",
    "Microsoft Technologies",
    "Microsoft Azure",
    "Amazon Web Services",
    "DevOps"
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section with Background Image */}
      <div className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: "url('/images/hero-bg.svg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.1
        }}></div>
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">
            Transform Your Career with Expert Training
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto animate-slide-in-left opacity-90">
            Master cutting-edge technologies and advance your IT career with MSH Global&apos;s comprehensive training programs designed for the future of technology.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up" style={{animationDelay: '0.3s'}}>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <div className="text-3xl font-bold">15+</div>
              <div className="text-sm opacity-90">Technologies</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <div className="text-3xl font-bold">100%</div>
              <div className="text-sm opacity-90">Practical Learning</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <div className="text-3xl font-bold">Expert</div>
              <div className="text-sm opacity-90">Instructors</div>
            </div>
          </div>
        </div>
      </div>

      <div className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto mb-12">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 animate-fade-in-up">
                Empowering Tomorrow&apos;s Technology Leaders
              </h2>
              <p className="text-lg text-gray-700 mb-8 animate-slide-in-left max-w-3xl mx-auto">
                In today&apos;s rapidly evolving IT landscape, staying ahead means continuously adapting to new technologies.
                MSH Global bridges the gap between traditional skills and cutting-edge innovations, preparing professionals
                for the future of technology through comprehensive, industry-focused training programs.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg animate-fade-in-up mb-8" style={{animationDelay: '0.3s'}}>
              <h3 className="text-2xl font-semibold mb-6 text-blue-600">MSH Global School: Excellence in Education</h3>
              <p className="text-gray-700 mb-4 text-lg">
                &ldquo;MSH Global School delivers exceptional training by providing students with expert guidance and
                practical knowledge that drives real-world success.&rdquo;
              </p>
              <p className="text-gray-700">
                Our training programs are meticulously designed to enhance IT professionals&apos; skills while introducing
                them to emerging technologies. We specialize in AI development, machine learning, and intelligent
                automation, making us the ideal choice for recent graduates seeking industry-ready education and
                established professionals looking to advance their careers in the dynamic IT sector.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg mt-8 animate-fade-in-up" style={{animationDelay: '0.5s'}}>
              <h3 className="text-2xl font-semibold mb-6 text-green-600">Comprehensive Technology Training</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {trainingCourses.map((course, index) => (
                  <div key={index} className="flex items-center space-x-3 animate-fade-in-up group p-3 rounded-lg hover:bg-blue-50 transition-colors duration-300" style={{animationDelay: `${0.6 + index * 0.05}s`}}>
                    <span className="text-green-500 text-xl group-hover:scale-110 transition-transform duration-300">✓</span>
                    <span className="text-gray-700 group-hover:text-blue-600 transition-colors duration-300 font-medium">{course}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition-all duration-300 hover:scale-105 animate-fade-in-up group" style={{animationDelay: '0.6s'}}>
              <div className="flex justify-center mb-6">
                <img
                  src="/images/think-illustration.svg"
                  alt="Strategic thinking and analysis"
                  className="w-24 h-24 group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <h4 className="text-2xl font-semibold mb-4 group-hover:text-blue-600 transition-colors duration-300">Analyze</h4>
              <p className="text-gray-600 text-lg">Identify emerging IT trends and skill requirements to stay ahead in the industry.</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition-all duration-300 hover:scale-105 animate-fade-in-up group" style={{animationDelay: '0.8s'}}>
              <div className="flex justify-center mb-6">
                <img
                  src="/images/make-illustration.svg"
                  alt="Creating innovative solutions"
                  className="w-24 h-24 group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <h4 className="text-2xl font-semibold mb-4 group-hover:text-green-600 transition-colors duration-300">Develop</h4>
              <p className="text-gray-600 text-lg">Create customized training programs that align with industry demands and career goals.</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition-all duration-300 hover:scale-105 animate-fade-in-up group" style={{animationDelay: '1s'}}>
              <div className="flex justify-center mb-6">
                <img
                  src="/images/solve-illustration.svg"
                  alt="Solving complex challenges"
                  className="w-24 h-24 group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <h4 className="text-2xl font-semibold mb-4 group-hover:text-orange-600 transition-colors duration-300">Excel</h4>
              <p className="text-gray-600 text-lg">Equip professionals with advanced skills for leadership roles and career advancement.</p>
            </div>
          </div>

          <div className="text-center mt-16 animate-fade-in-up" style={{animationDelay: '1.2s'}}>
            <h3 className="text-3xl font-bold mb-8 text-gray-800">Why Choose MSH Global Training?</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-lg hover:from-blue-100 hover:to-blue-200 transition-all duration-300 animate-slide-in-left shadow-lg">
                <h4 className="text-2xl font-semibold mb-4 text-blue-700">Industry Veteran Instructors</h4>
                <p className="text-gray-700 text-lg">Learn from seasoned professionals with extensive real-world experience and deep industry insights.</p>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-lg hover:from-green-100 hover:to-green-200 transition-all duration-300 animate-slide-in-right shadow-lg">
                <h4 className="text-2xl font-semibold mb-4 text-green-700">Hands-On Learning Experience</h4>
                <p className="text-gray-700 text-lg">Engage in practical training with live projects, real-world scenarios, and industry-standard case studies.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
