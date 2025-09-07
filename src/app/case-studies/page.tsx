import Link from 'next/link';
import { Button } from '../../components/ui/button';

export default function CaseStudies() {
  const caseStudies = [
    {
      id: 'duckcreek',
      title: 'DuckCreek Insurance Platform Implementation',
      client: 'Leading Insurance Provider',
      challenge: 'Legacy systems causing inefficiencies in policy management and claims processing',
      solution: 'Complete migration to DuckCreek platform with custom integrations',
      results: [
        '60% reduction in claims processing time',
        '40% improvement in customer satisfaction',
        '25% cost savings in operational expenses'
      ],
      technologies: ['DuckCreek Policy', 'DuckCreek Billing', 'DuckCreek Claims', 'API Integration'],
      image: '/images/duckcreek-case-study.svg'
    },
    {
      id: 'azure-cognitive',
      title: 'Azure Cognitive Services for Document Intelligence',
      client: 'Financial Services Corporation',
      challenge: 'Manual document processing causing delays and errors in loan applications',
      solution: 'Implementation of Azure Form Recognizer and Computer Vision for automated document processing',
      results: [
        '80% reduction in document processing time',
        '95% accuracy in data extraction',
        '50% reduction in operational costs'
      ],
      technologies: ['Azure Form Recognizer', 'Azure Computer Vision', 'Azure Cognitive Services', 'Azure Functions'],
      image: '/images/azure-case-study.svg'
    },
    {
      id: 'onbase',
      title: 'OnBase ECM Implementation for Healthcare',
      client: 'Regional Healthcare Network',
      challenge: 'Scattered patient records across multiple systems causing compliance and access issues',
      solution: 'Unified document management with OnBase ECM and custom workflow automation',
      results: [
        '70% faster patient record retrieval',
        '100% HIPAA compliance achieved',
        '40% reduction in administrative overhead'
      ],
      technologies: ['OnBase ECM', 'OnBase Workflow', 'OnBase Capture', 'Integration APIs'],
      image: '/images/onbase-case-study.svg'
    },
    {
      id: 'policypal',
      title: 'PolicyPal AI Chat – Smarter Conversations for Insurance',
      client: 'Insurance Providers',
      challenge: 'Inefficient customer interactions and agent support in insurance processes',
      solution: 'Implementation of PolicyPal AI Chat for intelligent conversational assistance',
      results: [
        'Improved customer satisfaction by 50%',
        'Reduced call center volumes by 30%',
        'Increased agent efficiency by 40%'
      ],
      technologies: ['Generative AI', 'Natural Language Processing', 'API Integration', 'Duck Creek', 'Guidewire'],
      image: '/images/policypal-case-study.svg'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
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
            Success Stories & Case Studies
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto animate-slide-in-left opacity-90">
            Discover how MSH Global has transformed businesses with innovative technology solutions and measurable results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up" style={{animationDelay: '0.3s'}}>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <div className="text-3xl font-bold">10+</div>
              <div className="text-sm opacity-90">Projects Completed</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <div className="text-3xl font-bold">95%</div>
              <div className="text-sm opacity-90">Client Satisfaction</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <div className="text-3xl font-bold">50%</div>
              <div className="text-sm opacity-90">Average Efficiency Gain</div>
            </div>
          </div>
        </div>
      </div>

      <div className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 animate-fade-in-up">
              Real Results, Real Impact
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto animate-slide-in-left">
              Explore our comprehensive case studies showcasing successful implementations of cutting-edge technologies
              that have delivered measurable business value to our clients.
            </p>
          </div>

          <div className="space-y-16">
            {caseStudies.map((study, index) => (
              <div key={study.id} className="bg-white rounded-lg shadow-xl overflow-hidden animate-fade-in-up" style={{animationDelay: `${0.2 * index}s`}}>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                  {/* Content Section */}
                  <div className="p-8 lg:p-12">
                    <div className="mb-6">
                      <h3 className="text-2xl md:text-3xl font-bold mb-2 text-blue-600">{study.title}</h3>
                      <p className="text-lg text-gray-600 font-medium">{study.client}</p>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <h4 className="text-lg font-semibold mb-2 text-red-600">Challenge</h4>
                        <p className="text-gray-700">{study.challenge}</p>
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold mb-2 text-blue-600">Solution</h4>
                        <p className="text-gray-700">{study.solution}</p>
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold mb-3 text-green-600">Key Results</h4>
                        <ul className="space-y-2">
                          {study.results.map((result, idx) => (
                            <li key={idx} className="flex items-center space-x-2">
                              <span className="text-green-500 text-lg">✓</span>
                              <span className="text-gray-700">{result}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold mb-3 text-purple-600">Technologies Used</h4>
                        <div className="flex flex-wrap gap-2">
                          {study.technologies.map((tech, idx) => (
                            <span key={idx} className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Image Section */}
                  <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 lg:p-12 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                        <span className="text-white text-4xl font-bold">
                          {study.id === 'duckcreek' ? 'DC' :
                           study.id === 'azure-cognitive' ? 'AZ' :
                           study.id === 'onbase' ? 'OB' : 'PP'}
                        </span>
                      </div>
                      <h4 className="text-xl font-semibold mb-2">
                        {study.id === 'duckcreek' ? 'DuckCreek Platform' :
                         study.id === 'azure-cognitive' ? 'Azure Cognitive Services' :
                         study.id === 'onbase' ? 'OnBase ECM' : 'PolicyPal AI Chat'}
                      </h4>
                      <p className="text-gray-600">
                        {study.id === 'duckcreek' ? 'Insurance Management Excellence' :
                         study.id === 'azure-cognitive' ? 'AI-Powered Intelligence' :
                         study.id === 'onbase' ? 'Document Management Mastery' : 'AI Conversational Assistant'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16 animate-fade-in-up" style={{animationDelay: '1s'}}>
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-12 rounded-lg shadow-xl">
              <h3 className="text-3xl font-bold mb-4">Ready to Transform Your Business?</h3>
              <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                Discover how our expertise can drive similar results for your organization.
                Let&apos;s discuss your project requirements and explore the possibilities.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 transform hover:scale-105 transition-all duration-300">
                    Start Your Project
                  </Button>
                </Link>
                <Link href="/services">
                  <Button size="lg" variant="outline" className="border-white text-white bg-transparent hover:bg-white hover:text-blue-600 transform hover:scale-105 transition-all duration-300">
                    Explore Our Services
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
