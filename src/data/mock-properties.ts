export type Property = {
  id: string;
  title: string;
  description: string;
  price: number;
  area: number;
  facing: string;
  status: "Available" | "Sold" | "Reserved";
  projectId: string;
  projectName: string;
  images: string[];
  type: "Plot" | "Villa" | "Apartment";
  location: string;
};

export const mockProperties: Property[] = [
  {
    id: "p1",
    title: "Premium Corner Plot",
    description: "A beautiful corner plot in the heart of Rainbow Family Resort with easy access to the clubhouse and main entrance.",
    price: 4500000,
    area: 250, // Sq Yards
    facing: "East",
    status: "Available",
    projectId: "rainbow-resort",
    projectName: "Rainbow Family Resort",
    type: "Plot",
    location: "Warangal Highway",
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    ]
  },
  {
    id: "v1",
    title: "Luxury 4BHK Villa",
    description: "Spacious 4 bedroom villa with modern architecture, private garden, and premium finishes throughout.",
    price: 12500000,
    area: 3200, // Sq Ft
    facing: "North",
    status: "Available",
    projectId: "rainbow-resort",
    projectName: "Rainbow Family Resort",
    type: "Villa",
    location: "Warangal Highway",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1600607686527-6fb886090705?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    ]
  },
  {
    id: "p2",
    title: "Lakeview Residential Plot",
    description: "Scenic plot overlooking the central lake. Perfect for building your dream retirement home.",
    price: 3800000,
    area: 200,
    facing: "West",
    status: "Reserved",
    projectId: "green-meadows",
    projectName: "Green Meadows",
    type: "Plot",
    location: "Kazipet",
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    ]
  },
  {
    id: "p3",
    title: "Standard Plot - Phase 1",
    description: "Excellent value plot in the newly launched Phase 1 block. High appreciation potential.",
    price: 2500000,
    area: 150,
    facing: "South",
    status: "Sold",
    projectId: "sunrise-enclave",
    projectName: "Sunrise Enclave",
    type: "Plot",
    location: "Warangal Rural",
    images: [
      "https://images.unsplash.com/photo-1524813686514-a57563d77965?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    ]
  },
  {
    id: "v2",
    title: "Modern 3BHK Villa",
    description: "Contemporary 3 bedroom villa with open floor plan and high ceilings.",
    price: 8500000,
    area: 2400,
    facing: "East",
    status: "Available",
    projectId: "rainbow-resort",
    projectName: "Rainbow Family Resort",
    type: "Villa",
    location: "Warangal Highway",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    ]
  },
  {
    id: "p4",
    title: "Double Size Plot",
    description: "Massive combined plot suitable for a large estate or multiple units.",
    price: 8000000,
    area: 500,
    facing: "North",
    status: "Available",
    projectId: "rainbow-resort",
    projectName: "Rainbow Family Resort",
    type: "Plot",
    location: "Warangal Highway",
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    ]
  }
];
