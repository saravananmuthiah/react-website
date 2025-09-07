import { Card, CardContent } from './ui/card';

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    position: "CTO, TechCorp Solutions",
    content: "MSH Global provided us with exceptional IT professionals who seamlessly integrated into our team. Their AI development expertise helped us implement intelligent automation that transformed our operations and met critical project deadlines.",
    rating: 5,
    avatar: "/images/avatar-1.svg"
  },
  {
    id: 2,
    name: "Michael Chen",
    position: "Project Manager, InnovateLabs",
    content: "The quality of candidates from MSH Global is outstanding. They understand our technical requirements and provide professionals who are not just skilled but also experts in cutting-edge AI technologies and machine learning.",
    rating: 5,
    avatar: "/images/avatar-2.svg"
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    position: "HR Director, DataFlow Inc",
    content: "Working with MSH Global has been a game-changer for our recruitment process. Their expertise in IT staffing and AI development solutions, combined with their commitment to quality, is unmatched in the industry.",
    rating: 5,
    avatar: "/images/avatar-3.svg"
  }
];

const Testimonials = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 animate-fade-in-up">
          Happy Customer Feedback
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={testimonial.id}
              className="bg-white p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 animate-fade-in-up"
              style={{animationDelay: `${index * 0.2}s`}}
            >
              <CardContent className="p-0">
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.avatar}
                    alt={`${testimonial.name} avatar`}
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-gray-600 text-sm">{testimonial.position}</p>
                  </div>
                </div>
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg animate-pulse" style={{animationDelay: `${i * 0.1}s`}}>★</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">
                  &ldquo;{testimonial.content}&rdquo;
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
