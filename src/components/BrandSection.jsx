import brand1 from "../assets/Item.png";
import brand2 from "../assets/Item-2.png";
import brand3 from "../assets/Item-3.png";
import brand4 from "../assets/Item-4.png";
import brand5 from "../assets/Item-5.png";
import brand6 from "../assets/Item-1.png";
function BrandsSection() {
    
  const brands = [
    { logo: brand1, name: "Logitech" },
    { logo: brand2, name: "Brand 2" },
    { logo: brand3, name: "Brand 3" },
    { logo: brand4, name: "Brand 4" },
      { logo: brand5, name: "Brand 5" },
    { logo: brand6, name: "Brand 6" },
  ];

  return (
    <section className="px-6 py-16 md:py-20 bg-black ">
      <p className="text-cyan-400 text-sm font-semibold tracking-wider text-center mb-12">
        SUPPORTED BY GLOBAL BRANDS
      </p>

      <div className="grid grid-cols-2 mx-auto max-w-7xl md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center">
        {brands.map((brand, index) => (
          <div key={index} className="">
            <img
              src={brand.logo}
              alt={brand.name}
              className="h-10  md:h-12 object-contain grayscale hover:grayscale-0 transition"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default BrandsSection;
