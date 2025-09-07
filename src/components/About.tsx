const About = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 animate-fade-in-up">
            About MSH Global
          </h2>
          <p className="text-lg mb-6 animate-slide-in-left">
            MSH Global Inc is a growing company that helps with IT jobs and advice. We give good work to our clients and use new technologies to solve problems.
          </p>
          <p className="text-lg mb-6 animate-slide-in-right" style={{animationDelay: '0.2s'}}>
            Our team has skilled workers who know a lot about different tech areas. We focus on quality and use AI to make things better for businesses.
          </p>
          <p className="text-lg mb-6 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            We believe in working together and always learning new things. Our goal is to help your business succeed with smart solutions.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-xl transition-all duration-300 hover:scale-105 animate-fade-in-up group" style={{animationDelay: '0.6s'}}>
              <div className="flex justify-center mb-4">
                <img
                  src="/images/think-illustration.svg"
                  alt="Think illustration"
                  className="w-24 h-24 group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <h3 className="text-xl font-semibold mb-4 group-hover:text-blue-600 transition-colors duration-300">Think</h3>
              <p className="text-gray-600">We look at your needs and plan the best answers.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-xl transition-all duration-300 hover:scale-105 animate-fade-in-up group" style={{animationDelay: '0.8s'}}>
              <div className="flex justify-center mb-4">
                <img
                  src="/images/make-illustration.svg"
                  alt="Make illustration"
                  className="w-24 h-24 group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <h3 className="text-xl font-semibold mb-4 group-hover:text-green-600 transition-colors duration-300">Make</h3>
              <p className="text-gray-600">We create and use new IT ideas.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-xl transition-all duration-300 hover:scale-105 animate-fade-in-up group" style={{animationDelay: '1s'}}>
              <div className="flex justify-center mb-4">
                <img
                  src="/images/solve-illustration.svg"
                  alt="Solve illustration"
                  className="w-24 h-24 group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <h3 className="text-xl font-semibold mb-4 group-hover:text-orange-600 transition-colors duration-300">Solve</h3>
              <p className="text-gray-600">We give results that help your business grow.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
