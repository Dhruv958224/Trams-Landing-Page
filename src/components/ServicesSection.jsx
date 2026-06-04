import { motion } from "framer-motion";

export default function ServicesSection() {
  const services = [
    {
      title: "Collaborative & Partnership",
      desc: "Office of multiple interest content",
    },
    {
      title: "We talk about our weight",
      desc: "The hanger US Air force digital experimental",
    },
    {
      title: "Piloting digital confidence",
      desc: "Delta faucet content, social, digital",
    },
  ];

  return (
    <section className="px-8 py-24 bg-[#F5F5F5]">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-light">
          What we <span className="bg-green-300 px-3 py-1 rounded-full">can</span> offer you!
        </h2>
      </div>

      {/* Service rows */}
      <div className="divide-y divide-gray-300 max-w-4xl mx-auto">
        {services.map((service, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.02 }}
            className="flex justify-between items-center py-6 cursor-pointer transition-transform"
          >
            {/* Left description */}
            <p className="text-gray-500 w-1/3">{service.desc}</p>

            {/* Center title */}
            <h3 className="text-xl font-semibold w-1/2">{service.title}</h3>

            {/* Right arrow */}
            <span className="text-2xl text-gray-700 hover:text-black transition-colors">
              →
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
