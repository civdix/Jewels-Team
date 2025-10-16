export default function Process() {
  const services = [
    {
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80',
      title: 'Choose your products',
      description: 'Our client care experts are always here to help.',
      bgColor: 'bg-cyan-200'
    },
    {
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80',
      title: 'Live video confirmation',
      description: "We're happy to help with in-store or virtual appointments.",
      bgColor: 'bg-stone-200'
    },
    {
      image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800&q=80',
      title: 'Book an appointment',
      description: 'All purchases arrive in our iconic Blue Box, tied with a white',
      bgColor: 'bg-cyan-300'
    },
    {
      image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800&q=80',
      title: 'Your product at home',
      description: 'All purchases arrive in our iconic Blue Box, tied with a white',
      bgColor: 'bg-cyan-300'
    }
  ];

  return (
    <div className="w-full bg-white py-12 px-4">
      <div className="mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div key={index} className="flex flex-col">
              <div className={`w-full aspect-square ${service.bgColor} rounded-sm overflow-hidden mb-6`}>
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-3 text-center">
                {service.title}
              </h3>
              <p className="text-sm text-gray-600 text-center leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}