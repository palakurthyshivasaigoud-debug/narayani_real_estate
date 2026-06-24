export default function AboutPage() {
  return (
    <div className="pt-24 pb-20">
      {/* Page Header */}
      <section className="bg-primary text-white py-20 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">About NARAYANI</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Building trust and premium living spaces in Warangal since 2008.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Founded with a vision to redefine the real estate landscape of Warangal, Narayani Real Estates & Developers has grown into a symbol of trust, quality, and luxury.
                </p>
                <p>
                  Over the past 15 years, we have consistently delivered exceptional residential and commercial projects that blend modern architecture with sustainable living. Our commitment to excellence is reflected in every project we undertake.
                </p>
                <p>
                  We believe that a home is more than just a physical structure; it is a sanctuary where memories are made. This philosophy drives us to create spaces that offer both comfort and premium amenities.
                </p>
              </div>
            </div>
            <div className="relative h-[400px] rounded-xl overflow-hidden shadow-xl bg-gray-200">
              {/* Fallback color if image doesn't load */}
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-10 rounded-xl shadow-sm border border-gray-100 border-t-4 border-t-accent">
              <h3 className="text-2xl font-bold text-primary mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To provide premium, affordable, and sustainable real estate solutions that enhance the quality of life for our customers while ensuring transparency and trust in every transaction.
              </p>
            </div>
            <div className="bg-white p-10 rounded-xl shadow-sm border border-gray-100 border-t-4 border-t-primary">
              <h3 className="text-2xl font-bold text-primary mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be the most trusted and preferred real estate developer in Telangana, known for our innovative designs, unparalleled quality, and customer-centric approach.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
