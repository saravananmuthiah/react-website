import Link from 'next/link';
import { Button } from '../../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';

export default function ExpertTeam() {
  return (
    <div className="py-16 bg-gradient-to-br from-blue-50 to-purple-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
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
              <li className="text-gray-800 font-medium">Expert Team</li>
            </ol>
          </nav>

          <h1 className="text-4xl md:text-5xl font-bold text-center mb-8 animate-fade-in-up">
            Our Expert Team
          </h1>
          <p className="text-lg text-center mb-12 animate-slide-in-left">
            Skilled workers with lots of experience in different tech areas. Our team is the backbone of our success.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <Card className="hover:shadow-xl transition-shadow duration-300 animate-fade-in-up">
              <CardHeader>
                <CardTitle>Diverse Skills</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Our team includes experts in software development, cloud computing, AI, cybersecurity, and more. We cover all your IT needs.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow duration-300 animate-slide-in-right">
              <CardHeader>
                <CardTitle>Years of Experience</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  With decades of combined experience, our professionals bring deep knowledge and proven results to every project.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow duration-300 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
              <CardHeader>
                <CardTitle>Continuous Learning</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  We stay updated with the latest technologies through training and certifications to deliver cutting-edge solutions.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow duration-300 animate-slide-in-right" style={{animationDelay: '0.2s'}}>
              <CardHeader>
                <CardTitle>Client-Focused</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Our team works closely with clients to understand their needs and deliver personalized, effective solutions.
                </CardDescription>
              </CardContent>
            </Card>
          </div>

          {/* Related Pages */}
          <div className="mt-12">
            <h3 className="text-2xl font-semibold text-center mb-6">Learn More About Us</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Link href="/services/quality-focus">
                <div className="p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 text-center">
                  <h4 className="text-lg font-semibold text-green-600 mb-2">Quality Focus</h4>
                  <p className="text-gray-600 text-sm">Discover our commitment to delivering high-quality solutions.</p>
                </div>
              </Link>
              <Link href="/services/ai-expertise">
                <div className="p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 text-center">
                  <h4 className="text-lg font-semibold text-purple-600 mb-2">AI Expertise</h4>
                  <p className="text-gray-600 text-sm">Explore our advanced AI and machine learning capabilities.</p>
                </div>
              </Link>
            </div>
          </div>

          <div className="text-center">
            <h2 className="text-2xl font-semibold mb-4">Work With Our Experts</h2>
            <p className="text-lg mb-8">Let our experienced team help you achieve your goals.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/services">
                <Button variant="outline" size="lg" className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-300">
                  ← Back to Services
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 transform hover:scale-105 transition-all duration-300">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
