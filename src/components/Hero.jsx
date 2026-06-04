import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative flex flex-col items-center text-center px-6 py-24 bg-[#F5F5F5]">
      {/* Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-6xl md:text-8xl font-extralight leading-tight max-w-5xl"
      >
        The <span className="border-b-4 border-yellow-400">thinkers</span> and doers were{" "}
        <span className="bg-pink-300 px-2 rounded-xl">changing</span> the{" "}
        <span className="bg-green-300 px-3 rounded-full">status</span> Quo with
      </motion.h1>

      {/* Description */}
      <p className="mt-6 max-w-2xl text-gray-600">
        We are a team of strategists, designers, communicators, researchers. Together, we believe
        that progress only happens when you refuse to play things safe.
      </p>

      {/* Floating Avatars */}
      <div className="flex gap-6 mt-10">
        <motion.img
          src="/images/Trams3.png"
          alt="avatar"
          className="w-50 h-50 rounded-full border-4 border-white shadow-lg"
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 3 }}
        />
        <motion.img
          src="/images/Trams4.png"
          alt="avatar"
          className="w-50 h-50 rounded-full border-4 border-white shadow-lg"
          animate={{ y: [0, -15, 0] }}
          transition={{ repeat: Infinity, duration: 4 }}
        />
         <motion.img
          src="/images/Trams7.png"
          alt="avatar"
          className="w-50 h-50 rounded-full border-4 border-white shadow-lg"
          animate={{ y: [0, -15, 0] }}
          transition={{ repeat: Infinity, duration: 4 }}
        />
      </div>

      {/* Decorative Shapes */}
      <div className="absolute left-0 top-1/3 w-24 h-24 bg-black rounded-full opacity-20"></div>
      <div className="absolute right-0 top-1/4 w-32 h-16 bg-purple-400 rounded-t-full opacity-30"></div>
    </section>
  );
}
