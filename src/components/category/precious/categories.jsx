import Image1 from '@/public/images/image/1.webp';
import Image2 from '@/public/images/image/2.webp';
import Image3 from '@/public/images/image/3.webp';
import Image4 from '@/public/images/image/4.webp';
import Image5 from '@/public/images/image/5.webp';
import Image from 'next/image';

export default function JewelryCategories() {
  const categories = [
    {
      name: 'Rings',
      image: Image1
    },
    {
      name: 'Earrings',
      image: Image2
    },
    {
      name: 'Pendants',
      image: Image3
    },

    {
      name: 'Braclets',
      image: Image4
    },
    {
      name: 'Sets',
      image: Image5
    }
  ];

  return (
    <div className="w-full bg-white py-8 px-4">
      <div className="mx-auto">
        <div className="">
          <div className="flex gap-4 flex-row items-center justify-center pb-4 scrollbar-hide">
            {categories.map((category, index) => (
              <div
                key={index}
                className="flex flex-col items-center"
              >
                <div className="w-44 h-44 relative overflow-hidden rounded-3xl ">
                  <Image 
                  src={category.image}
                  fill
                  alt={category.name}
                  />
                </div>
                <h3 className="text-lg font-medium text-gray-800">
                  {category.name}
                </h3>
              </div>
            ))}
          </div>
          
        </div>
      </div>

    </div>
  );
}