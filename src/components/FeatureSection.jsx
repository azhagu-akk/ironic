import { FileText, Send, Globe } from "lucide-react";
import image1 from "../assets/Vector.png";
import image2 from "../assets/Vector-2.png";
import image3 from "../assets/Vector-1.png";

function FeaturesSection() {
  const features = [
    {
      icon: image1,
      title: "Lower transaction fee",
      description:
        "A decentralised all-in-one platform accessible to consumers & brands with lower transaction fees & quantitative users.",
    },
    {
      icon: image2,
      title: "C2C transactions",
      description:
        "C2C transaction market offers exchanges of goods or services between consumers, usually via online platforms.",
    },
    {
      icon: image3,
      title: "Secure & flexibility",
      description:
        "Our real-product digital encryption and flexible, customizable sellers for a safe, convenient experience.",
    },
  ];

  return (
    <section className="px-6 py-16 md:py-24  mx-auto bg-black">
      <div className="text-center mb-16">
        <p className="text-cyan-400 text-sm font-semibold tracking-wider mb-4">
          WHY CHOOSE US
        </p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
          Core features of Iconic
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-[#242424] border border-[#333333] rounded-lg p-8 hover:border-[#444444] transition-colors"
          >
            <div className="mb-4 flex justify-center">
              <img
                src={feature.icon}
                alt={feature.title}
                className="w-36 h-36 mb-2"
              />
            </div>
            <h3 className="text-xl font-semibold text-white mb-4">
              {feature.title}
            </h3>
            <p className="text-gray-400 leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturesSection;
