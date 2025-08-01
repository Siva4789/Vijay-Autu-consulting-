
export interface Vehicle {
  id: string;
  type: 'car' | 'tractor';
  title: string;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  location: string;
  description: string;
  features: string[];
  condition: string;
  images: string[];
  isFeatured?: boolean;
  sellerInfo: {
    name: string;
    phone: string;
    email: string;
  };
  listingDate: string;
}

export const vehicles: Vehicle[] = [
  {
    id: "car-001",
    type: "car",
    title: "2017 Toyota Camry SE - Low Miles, One Owner",
    make: "Toyota",
    model: "Camry SE",
    year: 2017,
    price: 15900,
    mileage: 45000,
    location: "Seattle, WA",
    description: "Excellent condition Toyota Camry SE with only 45,000 miles. One owner, clean title, and complete service history. Features include backup camera, Bluetooth connectivity, power windows/locks, and more. This Camry has been meticulously maintained and is ready for its next owner.",
    features: ["Backup Camera", "Bluetooth", "Power Windows", "Power Locks", "Cruise Control", "Alloy Wheels"],
    condition: "Excellent",
    images: [
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=2070",
      "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?q=80&w=2070"
    ],
    isFeatured: true,
    sellerInfo: {
      name: "John Smith",
      phone: "(555) 123-4567",
      email: "john.smith@example.com"
    },
    listingDate: "2025-03-15"
  },
  {
    id: "car-002",
    type: "car",
    title: "2019 Honda Civic EX - Fuel Efficient Commuter",
    make: "Honda",
    model: "Civic EX",
    year: 2019,
    price: 18500,
    mileage: 32000,
    location: "Portland, OR",
    description: "2019 Honda Civic EX in excellent condition. This fuel-efficient commuter car gets great gas mileage and has plenty of modern features including Apple CarPlay, Android Auto, and Honda Sensing safety suite. The car has been regularly serviced and is ready for its next owner.",
    features: ["Apple CarPlay", "Android Auto", "Honda Sensing", "Sunroof", "Heated Seats", "Keyless Entry"],
    condition: "Excellent",
    images: [
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=2070",
      "https://images.unsplash.com/photo-1605816988069-b11383b50717?q=80&w=2048"
    ],
    isFeatured: true,
    sellerInfo: {
      name: "Sarah Johnson",
      phone: "(555) 987-6543",
      email: "sarah.j@example.com"
    },
    listingDate: "2025-03-20"
  },
  {
    id: "car-003",
    type: "car",
    title: "2015 Ford F-150 XLT - 4x4, Tow Package",
    make: "Ford",
    model: "F-150 XLT",
    year: 2015,
    price: 19800,
    mileage: 78000,
    location: "Denver, CO",
    description: "2015 Ford F-150 XLT 4x4 with tow package. This truck is perfect for work or play with its powerful V8 engine and 4-wheel drive capability. Features include bed liner, towing package, Bluetooth connectivity, and more. Well maintained and ready for its next adventure.",
    features: ["4x4", "Tow Package", "Bed Liner", "Bluetooth", "Backup Camera", "Power Windows/Locks"],
    condition: "Good",
    images: [
      "https://images.unsplash.com/photo-1626786706991-a731e443d465?q=80&w=1887",
      "https://images.unsplash.com/photo-1579693724677-345cfe6a21ed?q=80&w=2070"
    ],
    sellerInfo: {
      name: "Mike Wilson",
      phone: "(555) 234-5678",
      email: "mike.w@example.com"
    },
    listingDate: "2025-03-10"
  },
  {
    id: "tractor-001",
    type: "tractor",
    title: "2018 John Deere 5075E - Low Hours, Excellent Condition",
    make: "John Deere",
    model: "5075E",
    year: 2018,
    price: 42500,
    mileage: 350,
    location: "Boise, ID",
    description: "2018 John Deere 5075E utility tractor with only 350 hours. This tractor is in excellent condition and features a 75 HP engine, 4WD, and a quick-attach loader. Perfect for small to medium-sized farms or properties. Regular maintenance has been performed and it's ready to work.",
    features: ["75 HP Engine", "4WD", "Quick-Attach Loader", "540 PTO", "Power Steering", "Deluxe Operator Station"],
    condition: "Excellent",
    images: [
      "https://images.unsplash.com/photo-1573053009372-3dd4c5b5c760?q=80&w=2070",
      "https://images.unsplash.com/photo-1516136661791-f63e7229e39e?q=80&w=1928"
    ],
    isFeatured: true,
    sellerInfo: {
      name: "Robert Green",
      phone: "(555) 345-6789",
      email: "robert.g@example.com"
    },
    listingDate: "2025-03-18"
  },
  {
    id: "tractor-002",
    type: "tractor",
    title: "2016 New Holland T6.175 - Well Maintained Farm Tractor",
    make: "New Holland",
    model: "T6.175",
    year: 2016,
    price: 68000,
    mileage: 1200,
    location: "Des Moines, IA",
    description: "2016 New Holland T6.175 farm tractor with 1,200 hours. This powerful tractor features a 175 HP engine, 4WD, front loader, climate-controlled cab, and more. It has been well maintained with regular service and is ready for its next job. Perfect for medium to large farming operations.",
    features: ["175 HP Engine", "4WD", "Front Loader", "Climate-Controlled Cab", "Suspension Seat", "Auto Guidance Ready"],
    condition: "Very Good",
    images: [
      "https://images.unsplash.com/photo-1617219637968-54a85add92b6?q=80&w=2070",
      "https://images.unsplash.com/photo-1507668339897-8a035aa9527d?q=80&w=2143"
    ],
    isFeatured: true,
    sellerInfo: {
      name: "James Anderson",
      phone: "(555) 456-7890",
      email: "james.a@example.com"
    },
    listingDate: "2025-03-05"
  },
  {
    id: "tractor-003",
    type: "tractor",
    title: "2014 Kubota L3901 - Compact Utility Tractor",
    make: "Kubota",
    model: "L3901",
    year: 2014,
    price: 22500,
    mileage: 850,
    location: "Austin, TX",
    description: "2014 Kubota L3901 compact utility tractor with 850 hours. This versatile tractor is perfect for small properties, landscaping, or light agricultural work. Features include a 37 HP diesel engine, 4WD, and a LA525 front loader. Well maintained and ready to work.",
    features: ["37 HP Diesel Engine", "4WD", "LA525 Front Loader", "Hydrostatic Transmission", "Rear PTO", "3-Point Hitch"],
    condition: "Good",
    images: [
      "https://images.unsplash.com/photo-1589923188900-85dd792bd4d7?q=80&w=1965",
      "https://images.unsplash.com/photo-1562518631-12b933f5773b?q=80&w=2000"
    ],
    sellerInfo: {
      name: "David Martinez",
      phone: "(555) 567-8901",
      email: "david.m@example.com"
    },
    listingDate: "2025-02-28"
  },
  {
    id: "car-004",
    type: "car",
    title: "2020 Subaru Outback Premium - AWD, Low Miles",
    make: "Subaru",
    model: "Outback Premium",
    year: 2020,
    price: 26400,
    mileage: 28000,
    location: "Boulder, CO",
    description: "2020 Subaru Outback Premium with only 28,000 miles. This all-wheel drive vehicle is perfect for outdoor adventures and daily commuting. Features include eyesight driver assist technology, Apple CarPlay, Android Auto, heated seats, and more. Excellent condition and well maintained.",
    features: ["AWD", "Eyesight Driver Assist", "Apple CarPlay", "Android Auto", "Heated Seats", "Roof Rails"],
    condition: "Excellent",
    images: [
      "https://images.unsplash.com/photo-1494905998402-395d579af36f?q=80&w=2070",
      "https://images.unsplash.com/photo-1549350650-276be5b0d4b5?q=80&w=1924"
    ],
    sellerInfo: {
      name: "Emily Parker",
      phone: "(555) 678-9012",
      email: "emily.p@example.com"
    },
    listingDate: "2025-03-25"
  }
];

export const getFeaturedVehicles = (): Vehicle[] => {
  return vehicles.filter(vehicle => vehicle.isFeatured);
};

export const getVehiclesByType = (type: 'car' | 'tractor'): Vehicle[] => {
  return vehicles.filter(vehicle => vehicle.type === type);
};

export const getVehicleById = (id: string): Vehicle | undefined => {
  return vehicles.find(vehicle => vehicle.id === id);
};
