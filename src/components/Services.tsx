import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import servicesData from '../data/services';

const Services = () => {
  const getIconPath = (iconName: string) => {
    const iconMap: { [key: string]: string } = {
      ai: '/images/ai-icon.svg',
      consulting: '/images/consulting-icon.svg',
      web: '/images/web-icon.svg',
      software: '/images/software-icon.svg',
      qa: '/images/qa-icon.svg',
      design: '/images/design-icon.svg'
    };
    return iconMap[iconName] || '/images/ai-icon.svg';
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 animate-fade-in-up">
          Our Services
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {servicesData.map((service, index) => (
            <Card
              key={service.id}
              className="h-full hover:shadow-lg transition-all duration-300 hover:scale-105 animate-fade-in-up group"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                  <img
                    src={getIconPath(service.icon)}
                    alt={`${service.title} icon`}
                    className="w-16 h-16 group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <CardTitle className="group-hover:text-blue-600 transition-colors duration-300">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
