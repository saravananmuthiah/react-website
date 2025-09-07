import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

const Features = () => {
  const features = [
    {
      id: 1,
      title: "AI-Powered Solutions",
      description: "We use advanced AI and machine learning to create smart solutions that help your business grow and work better.",
      icon: "/images/ai-icon.svg"
    },
    {
      id: 2,
      title: "Expert Team",
      description: "Our skilled team has years of experience in IT, design, and consulting. We work together to solve your problems.",
      icon: "/images/consulting-icon.svg"
    },
    {
      id: 3,
      title: "Quality Focus",
      description: "We promise to deliver high-quality work that meets your needs. Every project is done with care and attention.",
      icon: "/images/qa-icon.svg"
    },
    {
      id: 4,
      title: "Fast and Reliable",
      description: "We finish projects on time and keep our promises. Your success is our top goal.",
      icon: "/images/software-icon.svg"
    },
    {
      id: 5,
      title: "Custom Designs",
      description: "We create beautiful and useful designs for websites, apps, and marketing. Everything is made just for you.",
      icon: "/images/design-icon.svg"
    },
    {
      id: 6,
      title: "Full Support",
      description: "We help you from start to finish. Our support team is always ready to answer questions and fix issues.",
      icon: "/images/web-icon.svg"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 animate-fade-in-up">
          Why Choose Us?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={feature.id}
              className="h-full hover:shadow-lg transition-all duration-300 hover:scale-105 animate-fade-in-up group"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                  <img
                    src={feature.icon}
                    alt={`${feature.title} icon`}
                    className="w-16 h-16 group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <CardTitle className="group-hover:text-blue-600 transition-colors duration-300">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
