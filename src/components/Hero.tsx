import { Button } from './ui/button';

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.svg"
          alt="AI Technology Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/80 to-purple-600/80"></div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-20 h-20 bg-white/10 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-32 w-16 h-16 bg-blue-300/20 rounded-full animate-bounce" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-32 left-40 w-12 h-12 bg-purple-300/20 rounded-full animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-white/5 rounded-full animate-bounce" style={{animationDelay: '0.5s'}}></div>
      </div>

      <div className="relative z-10 text-center text-white px-4 animate-fade-in-up">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-slide-in-left">
          Grow Your Business Now in a More Excellent Way
        </h1>
        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto animate-slide-in-right" style={{animationDelay: '0.3s'}}>
          MSH Global Inc is a fast-growing IT staffing and consulting firm that focuses on
          delivering quality work for clients. Our excellent track record includes cutting-edge
          AI development solutions alongside innovative Staffing and Consulting services that make us reliable partners for all your IT needs.
        </p>
        <Button
          size="lg"
          className="bg-white text-blue-600 hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 animate-fade-in-up"
          style={{animationDelay: '0.6s'}}
        >
          Get Started
        </Button>
      </div>
    </section>
  );
};

export default Hero;
