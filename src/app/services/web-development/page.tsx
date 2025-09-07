import Link from 'next/link';
import { Button } from '../../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';

export default function WebDevelopment() {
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
              <li className="text-gray-900 font-medium">Web Development</li>
            </ol>
          </nav>

          <h1 className="text-4xl md:text-5xl font-bold text-center mb-8 animate-fade-in-up">
            Web Development
          </h1>
          <p className="text-lg text-center mb-12 animate-slide-in-left">
            Your website is the key part of your company&apos;s marketing plan. We build custom web solutions using new technologies.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <Card className="hover:shadow-xl transition-shadow duration-300 animate-fade-in-up">
              <CardHeader>
                <CardTitle>Custom Websites</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  We create websites that match your brand and meet your business needs.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow duration-300 animate-slide-in-right">
              <CardHeader>
                <CardTitle>E-commerce Solutions</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Build online stores that are easy to use and help you sell more products.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow duration-300 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
              <CardHeader>
                <CardTitle>Responsive Design</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Websites that look great on all devices, from phones to computers.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow duration-300 animate-slide-in-right" style={{animationDelay: '0.2s'}}>
              <CardHeader>
                <CardTitle>CMS Integration</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Easy-to-use content management systems so you can update your site yourself.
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
            <h2 className="text-2xl font-semibold mb-4">Ready to Build Your Website?</h2>
            <p className="text-lg mb-8">Let&apos;s create a website that helps your business grow.</p>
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
