import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="animate-fade-in-up">
            <Link href="/" className="flex items-center mb-4 group">
              <img
                src="/logo.png"
                alt="MSH Global Inc Logo"
                className="h-10 w-auto group-hover:scale-105 transition-transform duration-300"
              />
            </Link>
            <p className="mb-4">A fast-growing IT staffing and Consulting firm that focuses on delivering quality work for clients, specializing in AI development and intelligent automation solutions.</p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/mshglobalinc" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors duration-300 transform hover:scale-110" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
              <a href="https://www.instagram.com/mshglobalinc" target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 transition-colors duration-300 transform hover:scale-110" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
              <a href="https://twitter.com/mshglobalinc" target="_blank" rel="noopener noreferrer" className="hover:text-blue-300 transition-colors duration-300 transform hover:scale-110" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
              <a href="https://www.linkedin.com/company/mshglobalinc" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition-colors duration-300 transform hover:scale-110" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
            </div>
          </div>
          <div className="animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="hover:text-blue-400 transition-colors duration-300">Home</Link></li>
              <li><Link href="/about" className="hover:text-blue-400 transition-colors duration-300">About</Link></li>
              <li><Link href="/services" className="hover:text-blue-400 transition-colors duration-300">Services</Link></li>
              <li><Link href="/case-studies" className="hover:text-blue-400 transition-colors duration-300">Case Studies</Link></li>
              <li><Link href="/training" className="hover:text-blue-400 transition-colors duration-300">Training</Link></li>
              <li><Link href="/contact" className="hover:text-blue-400 transition-colors duration-300">Contact</Link></li>
            </ul>
          </div>
          <div className="animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            <h4 className="text-lg font-semibold mb-4">Best Services</h4>
            <ul className="space-y-2">
              <li><Link href="/services/it-consulting" className="hover:text-green-400 transition-colors duration-300">IT Consulting</Link></li>
              <li><Link href="/services/web-development" className="hover:text-green-400 transition-colors duration-300">Web Development</Link></li>
              <li><Link href="/services/software-development" className="hover:text-green-400 transition-colors duration-300">Software Development</Link></li>
              <li><Link href="/services/qa-testing" className="hover:text-green-400 transition-colors duration-300">QA & Testing</Link></li>
            </ul>
          </div>
          <div className="animate-fade-in-up" style={{animationDelay: '0.6s'}}>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2">
                <i className="fas fa-map-marker-alt text-blue-400"></i>
                <span>43 Matrick Ct Hillsborough NJ 08844</span>
              </li>
              <li className="flex items-center space-x-2">
                <i className="fas fa-envelope text-green-400"></i>
                <span>contact@mshglobal.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <i className="fas fa-phone text-yellow-400"></i>
                <span>(+1) 732 218 7580</span>
              </li>
              <li className="flex items-center space-x-2">
                <i className="fas fa-phone text-yellow-400"></i>
                <span>(+91) 90802 67314</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-700 text-center animate-fade-in-up" style={{animationDelay: '0.8s'}}>
          <p>&copy; 2025 MSH Global Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
