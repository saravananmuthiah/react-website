import Link from 'next/link';

export default function AIDevelopment() {
  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        {/* Breadcrumb Navigation */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-2 text-sm text-gray-600">
            <li>
              <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/services" className="hover:text-blue-600 transition-colors">Services</Link>
            </li>
            <li>/</li>
            <li className="text-gray-900 font-medium">AI Development</li>
          </ol>
        </nav>

        <h1 className="text-4xl md:text-5xl font-bold text-center mb-8">
          AI Development Services
        </h1>

        <div className="max-w-4xl mx-auto mb-12">
          <p className="text-lg text-center mb-8">
            Harness the power of artificial intelligence to transform your business operations.
            Our AI development services combine cutting-edge technology with industry expertise
            to deliver intelligent solutions that drive innovation and efficiency.
          </p>

          <div className="bg-white p-8 rounded-lg shadow-md mb-8">
            <h2 className="text-2xl font-semibold mb-4">Our AI Expertise</h2>
            <p className="text-gray-700 mb-4">
              At MSH Global Inc, we specialize in developing sophisticated AI solutions that
              leverage machine learning, natural language processing, computer vision, and
              intelligent automation to solve complex business challenges.
            </p>
            <p className="text-gray-700">
              Our team of AI experts works closely with clients to understand their unique
              requirements and develop customized AI solutions that deliver measurable results
              and competitive advantages.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-4">Machine Learning Solutions</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Predictive Analytics</li>
                <li>• Recommendation Systems</li>
                <li>• Pattern Recognition</li>
                <li>• Anomaly Detection</li>
              </ul>
            </div>
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-4">Natural Language Processing</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Chatbots & Virtual Assistants</li>
                <li>• Sentiment Analysis</li>
                <li>• Text Classification</li>
                <li>• Language Translation</li>
              </ul>
            </div>
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-4">Computer Vision</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Image Recognition</li>
                <li>• Object Detection</li>
                <li>• Facial Recognition</li>
                <li>• Quality Inspection</li>
              </ul>
            </div>
            <div className="bg-orange-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-4">Intelligent Automation</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Robotic Process Automation</li>
                <li>• Workflow Optimization</li>
                <li>• Smart Decision Making</li>
                <li>• Process Intelligence</li>
              </ul>
            </div>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold mb-6">Why Choose MSH Global for AI Development?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <h3 className="text-lg font-semibold mb-3">Expert Team</h3>
                <p className="text-gray-600">PhD-level AI researchers and engineers with years of experience</p>
              </div>
              <div className="text-center">
                <h3 className="text-lg font-semibold mb-3">Cutting-Edge Tech</h3>
                <p className="text-gray-600">Latest AI frameworks, tools, and cloud platforms</p>
              </div>
              <div className="text-center">
                <h3 className="text-lg font-semibold mb-3">Proven Results</h3>
                <p className="text-gray-600">Measurable ROI and business impact across industries</p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Pages */}
        <div className="mt-12">
          <h3 className="text-2xl font-semibold text-center mb-6">Learn More About Us</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link href="/services/expert-team">
              <div className="p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 text-center">
                <h4 className="text-lg font-semibold text-blue-600 mb-2">Expert Team</h4>
                <p className="text-gray-600 text-sm">Meet our skilled professionals with diverse expertise.</p>
              </div>
            </Link>
            <Link href="/services/quality-focus">
              <div className="p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 text-center">
                <h4 className="text-lg font-semibold text-green-600 mb-2">Quality Focus</h4>
                <p className="text-gray-600 text-sm">Discover our commitment to delivering high-quality solutions.</p>
              </div>
            </Link>
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-4">Ready to Transform Your Business with AI?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Contact us today to discuss how our AI development services can help you
            achieve your business objectives and stay ahead of the competition.
          </p>
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-8 rounded-lg">
            <h3 className="text-xl font-semibold mb-4">Get Started with AI Development</h3>
            <p className="mb-4">Let&apos;s discuss your AI project requirements and explore how we can help you leverage artificial intelligence for business success.</p>
            <a href="/contact" className="inline-block bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Contact Our AI Experts
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
