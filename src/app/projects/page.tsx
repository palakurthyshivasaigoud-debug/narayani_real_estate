import Link from "next/link";
import Image from "next/image";
import { MapPin, ArrowRight } from "lucide-react";

const projects = [
  {
    id: "rainbow-resort",
    title: "Rainbow Family Resort",
    location: "Warangal Highway",
    status: "Featured",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    href: "/rainbow-resort",
  },
  {
    id: "narayani-heights",
    title: "Narayani Heights",
    location: "Hanamkonda",
    status: "Completed",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
    href: "/contact",
  },
  {
    id: "green-meadows",
    title: "Green Meadows Villas",
    location: "Kazipet",
    status: "Ongoing",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2075&q=80",
    href: "/contact",
  },
  {
    id: "sunrise-enclave",
    title: "Sunrise Enclave Plots",
    location: "Warangal Rural",
    status: "Upcoming",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
    href: "/contact",
  },
];

export default function ProjectsPage() {
  return (
    <div className="pt-24 pb-20">
      <section className="bg-primary text-white py-20 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Our Projects</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Discover our portfolio of premium residential layouts, villas, and resorts.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {projects.map((project) => (
              <div key={project.id} className="group rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="relative h-64 sm:h-80 w-full overflow-hidden">
                  <Image 
                    src={project.image} 
                    alt={project.title} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-accent text-primary text-xs font-bold px-3 py-1 rounded-sm uppercase tracking-wider shadow-md">
                    {project.status}
                  </div>
                </div>
                <div className="p-6 md:p-8 bg-white">
                  <h3 className="text-2xl font-bold text-primary mb-2">{project.title}</h3>
                  <div className="flex items-center gap-2 text-gray-500 mb-6">
                    <MapPin size={16} />
                    <span>{project.location}</span>
                  </div>
                  <Link 
                    href={project.href} 
                    className="inline-flex items-center gap-2 text-primary font-semibold group-hover:text-accent transition-colors"
                  >
                    View Details <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
