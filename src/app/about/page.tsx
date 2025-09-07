export default function About() {
  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-8 animate-fade-in-up">
          About MSH Global
        </h1>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-semibold mb-4 animate-slide-in-left">We Offer the Best Solutions</h2>
          <p className="text-lg mb-6 animate-slide-in-right">
            MSH Global Inc is a quickly growing company that helps with IT jobs and advice. We give good work to our clients. Our great history of new ideas in staffing and consulting makes us trustworthy partners for all your IT needs.
          </p>
          <p className="text-lg mb-6 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            We have a good system with resources to help your business meet your special needs. Clients pick MSH Global Inc as their partner for finding workers. We solve problems like finding rare skills or filling jobs fast. We offer different ways to hire, like short-term contracts, trial hires, and permanent jobs. We also create custom solutions using new tech like AI, machine learning, and smart automation to keep up with changes.
          </p>
          <p className="text-lg mb-6 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            We hire smart and excited workers. We give them a good place to work where they can do well. We have placed many IT experts with different clients in various tech fields. We check their work and give training when needed so they can do great jobs.
          </p>
        </div>

        <div className="max-w-6xl mx-auto mt-16">
          <h2 className="text-3xl font-bold text-center mb-8 animate-fade-in-up">Our Expertise</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-500 to-blue-700 p-6 rounded-lg shadow-md text-center text-white hover:shadow-xl transition-all duration-300 hover:scale-105 animate-fade-in-up">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold">AZ</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-4">Microsoft Azure</h3>
              <p>We are experts in Microsoft Azure cloud services. We help you build, deploy, and manage applications in the cloud for better performance and security.</p>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-green-700 p-6 rounded-lg shadow-md text-center text-white hover:shadow-xl transition-all duration-300 hover:scale-105 animate-slide-in-left" style={{animationDelay: '0.2s'}}>
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold">DC</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-4">DuckCreek</h3>
              <p>Specialized in DuckCreek solutions for insurance and risk management. We implement and customize DuckCreek platforms to streamline your operations.</p>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-purple-700 p-6 rounded-lg shadow-md text-center text-white hover:shadow-xl transition-all duration-300 hover:scale-105 animate-slide-in-right" style={{animationDelay: '0.4s'}}>
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold">OB</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-4">OnBase Solutions</h3>
              <p>Experts in OnBase document management and workflow solutions. We help you digitize and automate your document processes for efficiency.</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-xl transition-all duration-300 hover:scale-105 animate-fade-in-up group" style={{animationDelay: '0.6s'}}>
            <div className="flex justify-center mb-4">
              <img
                src="/images/think-illustration.svg"
                alt="Think illustration"
                className="w-24 h-24 group-hover:scale-110 transition-transform duration-300"
              />
            </div>
            <h3 className="text-xl font-semibold mb-4 group-hover:text-blue-600 transition-colors duration-300">Think</h3>
            <p className="text-gray-600">We look at what you need and plan the best answers.</p>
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
  );
}
