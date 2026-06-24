export type PlotStatus = "Available" | "Sold" | "Reserved";

export type Plot = {
  id: string;
  plotNumber: string;
  area: number;
  facing: string;
  status: PlotStatus;
  price: number;
  points: string; // SVG polygon points (x,y x,y ...) for a 1000x1000 grid
};

export const mockPlots: Plot[] = [
  {
    id: "pl1",
    plotNumber: "A-01",
    area: 250,
    facing: "East",
    status: "Available",
    price: 4500000,
    points: "100,100 200,100 200,200 100,200"
  },
  {
    id: "pl2",
    plotNumber: "A-02",
    area: 250,
    facing: "East",
    status: "Sold",
    price: 4500000,
    points: "200,100 300,100 300,200 200,200"
  },
  {
    id: "pl3",
    plotNumber: "A-03",
    area: 300,
    facing: "North",
    status: "Reserved",
    price: 5400000,
    points: "300,100 450,100 450,200 300,200"
  },
  {
    id: "pl4",
    plotNumber: "B-01",
    area: 200,
    facing: "West",
    status: "Available",
    price: 3600000,
    points: "100,250 200,250 200,350 100,350"
  },
  {
    id: "pl5",
    plotNumber: "B-02",
    area: 200,
    facing: "West",
    status: "Available",
    price: 3600000,
    points: "200,250 300,250 300,350 200,350"
  },
  {
    id: "pl6",
    plotNumber: "C-01",
    area: 400,
    facing: "South",
    status: "Sold",
    price: 7200000,
    points: "400,300 550,300 550,450 400,450"
  },
  {
    id: "pl7",
    plotNumber: "C-02",
    area: 350,
    facing: "East",
    status: "Available",
    price: 6300000,
    points: "550,300 700,300 700,450 550,450"
  },
  {
    id: "pl8",
    plotNumber: "D-01",
    area: 500,
    facing: "North",
    status: "Available",
    price: 9000000,
    points: "150,500 350,500 350,700 150,700"
  },
  {
    id: "pl9",
    plotNumber: "D-02",
    area: 250,
    facing: "South",
    status: "Reserved",
    price: 4500000,
    points: "350,500 450,500 450,700 350,700"
  },
  {
    id: "pl10",
    plotNumber: "E-01",
    area: 250,
    facing: "West",
    status: "Available",
    price: 4500000,
    points: "600,550 750,550 750,650 600,650"
  }
];
