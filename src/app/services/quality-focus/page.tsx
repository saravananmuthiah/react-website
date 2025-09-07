import Link from 'next/link';
import { Button } from '../../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';

export default function QualityFocus() {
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
              <li className="text-gray-800 font-medium">Quality Focus</li>
            </ol>
          </nav>

          <h1 className="text-4xl md:text-5xl font-bold text-center mb-8 animate-fade-in-up">
            Our Quality Focus
          </h1>
          <p className="text-lg text-center mb-12 animate-slide-in-left">
            We promise to give high-quality work that fits your special needs. Quality is at the heart of everything we do.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <Card className="hover:shadow-xl transition-shadow duration-300 animate-fade-in-up">
              <CardHeader>
                <CardTitle>Rigorous Testing</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Every solution undergoes thorough testing to ensure it meets the highest standards and works perfectly.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow duration-300 animate-slide-in-right">
              <CardHeader>
                <CardTitle>Best Practices</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  We follow industry best practices and standards to deliver reliable, secure, and efficient solutions.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow duration-300 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
              <CardHeader>
                <CardTitle>Continuous Improvement</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  We regularly review and improve our processes to ensure we always deliver the best quality work.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow duration-300 animate-slide-in-right" style={{animationDelay: '0.2s'}}>
              <CardHeader>
                <CardTitle>Client Satisfaction</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Our focus on quality ensures client satisfaction and long-term partnerships built on trust and excellence.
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
              <Link href="/services/ai-expertise">
                <div className="p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 text-center">
                  <h4 className="text-lg font-semibold text-purple-600 mb-2">AI Expertise</h4>
                  <p className="text-gray-600 text-sm">Explore our advanced AI and machine learning capabilities.</p>
                </div>
              </Link>
            </div>
          </div>

          <div className="text-center">
            <h2 className="text-2xl font-semibold mb-4">Experience Our Quality</h2>
            <p className="text-lg mb-8">Choose us for work that exceeds expectations.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/services">
                <Button variant="outline" size="lg" className="border-green-600 text-green-600 hover:bg-green-600 hover:text-white transition-all duration-300">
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
