export default function ProgressSection() {
  return (
    <section className="grid md:grid-cols-2 gap-12 px-8 py-24 items-center bg-[#F5F5F5]">
      {/* Left image */}
      <div className="flex justify-center relative">
        <img
          src="/images/Trams1.png"
          alt="progress"
          className="rounded-full shadow-lg w-80 h-80 object-cover"
        />
        {/* Decorative shapes */}
        <div className="absolute -top-6 -left-6 w-16 h-16 bg-red-300 rotate-45"></div>
        <div className="absolute bottom-0 right-0 w-24 h-2 bg-red-400 rounded-full"></div>
      </div>

      {/* Right text */}
      <div>
        <h2 className="text-5xl font-light leading-tight">
          <span className="bg-green-300 px-3 py-1 rounded-full">See</span> how we can help you progress
        </h2>
        <p className="mt-6 text-gray-600 max-w-lg">
          We add a layer of fearless insights and action that allows change makers to accelerate
          their progress in areas such as brand, design, digital, comms and social research.
        </p>
        <a
          href="#"
          className="mt-4 inline-block text-gray-900 font-semibold border-b-2 border-gray-900 hover:text-green-600 hover:border-green-600 transition-colors"
        >
          Read More →
        </a>
      </div>
    </section>
  );
}
