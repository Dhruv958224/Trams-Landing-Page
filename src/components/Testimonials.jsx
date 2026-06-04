import { motion } from "framer-motion";

export default function Testimonials() {
  return (
    <section className="px-8 py-24 bg-[#F5F5F5]">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-light">
          <span className="bg-green-300 px-3 py-1 rounded-full">What</span> our customer says{" "}
          <span className="border-b-4 border-yellow-400">About Us</span>
        </h2>
      </div>

      <div className="relative max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-8">
        <p className="text-gray-700 italic">
          “Elementum delivered the site within the timeline as they requested. In the end, the client
          found a 50% increase in traffic within days since its launch. They also had an impressive
          ability to use technologies that the company hasn’t used, which have also proved to be easy
          to use and reliable.”
        </p>

        {/* Floating avatars */}
        <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 flex gap-4">
          <motion.img
            src="/images/Trams5.png"
            alt="customer"
            className="w-23 h-23 rounded-full border-4 border-white shadow-lg"
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
          />
          <motion.img
            src="/images/Trams6.png"
            alt="customer"
            className="w-23 h-23 rounded-full border-4 border-white shadow-lg"
            animate={{ y: [0, -15, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
          />
           <motion.img
            src="/images/Trams8.png"
            alt="customer"
            className="w-23 h-23 rounded-full border-4 border-white shadow-lg"
            animate={{ y: [0, -15, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
          />
        </div>
      </div>
    </section>
  );
}
