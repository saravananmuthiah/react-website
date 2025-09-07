import Link from 'next/link';
import { Button } from '../../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';

export default function SoftwareDevelopment() {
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
              <li className="text-gray-900 font-medium">Software Development</li>
            </ol>
          </nav>

          <h1 className="text-4xl md:text-5xl font-bold text-center mb-8 animate-fade-in-up">
            Software Development
          </h1>
          <p className="text-lg text-center mb-12 animate-slide-in-left">
            Custom software solutions made for your business needs, including AI-powered apps and smart systems.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <Card className="hover:shadow-xl transition-shadow duration-300 animate-fade-in-up">
              <CardHeader>
                <CardTitle>Custom Applications</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Software built just for your business to solve specific problems.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow duration-300 animate-slide-in-right">
              <CardHeader>
                <CardTitle>AI Integration</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Add smart AI features to your apps for better performance and insights.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow duration-300 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
              <CardHeader>
                <CardTitle>Mobile Apps</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Apps for phones and tablets that connect with your main systems.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow duration-300 animate-slide-in-right" style={{animationDelay: '0.2s'}}>
              <CardHeader>
                <CardTitle>System Integration</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Connect different software systems to work together smoothly.
                </CardDescription>
              </CardContent>
            </Card>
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
            <h2 className="text-2xl font-semibold mb-4">Need Custom Software?</h2>
            <p className="text-lg mb-8">We can build the perfect software solution for your business.</p>
            <Link href="/contact">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 transform hover:scale-105 transition-all duration-300">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
