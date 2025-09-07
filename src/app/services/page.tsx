import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import servicesData from '../../data/services';

export default function Services() {
  return (
    <div className="py-16 bg-gradient-to-br from-blue-50 to-purple-50 min-h-screen">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-8 animate-fade-in-up">
          Our Services
        </h1>
        <p className="text-lg text-center mb-12 max-w-3xl mx-auto animate-slide-in-left">
          MSH Global Inc provides a wide range of IT staffing and consulting services to help your business. We specialize in AI development and smart automation. Our skilled team uses the newest technologies, including advanced AI and machine learning, to give you good solutions.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => (
            <Link key={service.id} href={service.link || '#'}>
              <Card className="h-full hover:shadow-lg transition-all duration-300 hover:scale-105 animate-fade-in-up group" style={{animationDelay: `${index * 0.1}s`}}>
                <CardHeader className="text-center">
                  <div className="flex justify-center mb-4">
                    <img
                      src={`/images/${service.icon}-icon.svg`}
                      alt={`${service.title} icon`}
                      className="w-16 h-16 group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="mt-16 text-center animate-fade-in-up" style={{animationDelay: '0.5s'}}>
          <h2 className="text-2xl font-semibold mb-8">Why Pick MSH Global?</h2>
          <div className="max-w-4xl mx-auto space-y-8">
            <Link href="/services/expert-team" className="block">
              <div className="flex items-center space-x-6 p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 animate-slide-in-left cursor-pointer">
                <div className="flex-shrink-0">
                  <span className="text-3xl font-bold text-blue-600">01</span>
                </div>
                <div className="text-left">
                  <h3 className="text-xl font-semibold mb-2 text-gray-800">Expert Team</h3>
                  <p className="text-gray-600">Skilled workers with lots of experience in different tech areas.</p>
                </div>
              </div>
            </Link>
            <Link href="/services/quality-focus" className="block">
              <div className="flex items-center space-x-6 p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 animate-fade-in-up cursor-pointer" style={{animationDelay: '0.2s'}}>
                <div className="flex-shrink-0">
                  <span className="text-3xl font-bold text-green-600">02</span>
                </div>
                <div className="text-left">
                  <h3 className="text-xl font-semibold mb-2 text-gray-800">Quality Focus</h3>
                  <p className="text-gray-600">We promise to give high-quality work that fits your special needs.</p>
                </div>
              </div>
            </Link>
            <Link href="/services/ai-expertise" className="block">
              <div className="flex items-center space-x-6 p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 animate-slide-in-right cursor-pointer" style={{animationDelay: '0.4s'}}>
                <div className="flex-shrink-0">
                  <span className="text-3xl font-bold text-purple-600">03</span>
                </div>
                <div className="text-left">
                  <h3 className="text-xl font-semibold mb-2 text-gray-800">AI Expertise</h3>
                  <p className="text-gray-600">Top skills in artificial intelligence, machine learning, and smart automation solutions.</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
