export default function AboutSection() {
  return (
    <section className="grid md:grid-cols-2 gap-8 sm:gap-12 px-4 sm:px-8 lg:px-16 py-16 sm:py-24 items-center">
      {/* Left column */}
      <div>
        <h2 className="text-3xl sm:text-5xl font-light leading-tight">
          Tomorrow should be better than{" "}
          <span className="bg-green-300 px-3 py-1 rounded-full">today</span>
        </h2>
        <p className="mt-6 text-gray-600 max-w-lg">
          We believe in building a future where design and strategy drive meaningful progress.
        </p>
        <a
          href="#"
          className="mt-4 inline-block text-gray-900 font-semibold border-b-2 border-gray-900 hover:text-green-600 hover:border-green-600 transition-colors"
        >
          Read More →
        </a>
      </div>

      {/* Right column */}
      <div className="flex justify-center relative mt-10 md:mt-0">
        <img
          src="/images/Trams2.png"
          alt="future"
          className="rounded-full shadow-lg w-56 h-56 sm:w-80 sm:h-80 object-cover"
        />

        {/* Decorative shapes */}
        <div className="absolute -top-6 -left-6 w-16 h-16 sm:w-24 sm:h-24 bg-pink-200 rounded-full -z-10"></div>
        <div className="absolute bottom-0 right-0 w-12 h-12 sm:w-16 sm:h-16 border-4 border-green-400 rotate-12"></div>
        <div className="absolute -bottom-8 left-1/2 w-16 h-16 sm:w-20 sm:h-20 bg-red-300 rotate-45"></div>
        <div className="absolute top-1/3 -right-10 w-8 h-8 sm:w-12 sm:h-12 bg-purple-400 rounded-full"></div>
      </div>
    </section>
  );
}
