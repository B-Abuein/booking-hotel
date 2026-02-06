import allrooms_1 from "../src/assets/allrooms_1.jpg";
import allrooms_2 from "../src/assets/allrooms_2.jpg";
import allrooms_3 from "../src/assets/allrooms_3.jpg";
import allrooms_4 from "../src/assets/allrooms_4.jpg";
const roomsData = [
  {
    _id: "a1f64c7197bc1234abcd9012",
    hotel: "Hotel One",
    city: "USA",
    address: "Miami Beach, Florida, USA",
    roomType: "King Suite",
    pricePerNight: 450,
    amenities: ["Balcony", "Sea View", "High-Speed WiFi"],
    images: allrooms_1,
    rating: 5,
    isAvailable: true,
    createdAt: "2025-04-12T09:15:00.000Z",
    updatedAt: "2025-04-12T09:15:00.000Z",
  },
  {
    _id: "b2e75d8298cd2345bcde0123",
    hotel: "Hotel Two",
    city: "Istanbul",
    address: "Istanbul, turk",
    roomType: "Standard Twin",
    pricePerNight: 280,
    amenities: ["TV", "City View", "Breakfast Included"],
    images: allrooms_2,
    rating: 5,
    isAvailable: false,
    createdAt: "2025-04-13T11:30:00.000Z",
    updatedAt: "2025-04-13T11:30:00.000Z",
  },
  {
    _id: "c3d86e93a9de3456cdef1234",
    hotel: "Hotel Three",
    city: "New York",
    address: "New York City, USA",
    roomType: "Luxury Single",
    pricePerNight: 320,
    amenities: ["Work Desk", "Garden Access", "Air Conditioning"],
    images: allrooms_3,
    rating: 5,
    isAvailable: true,
    createdAt: "2025-04-14T14:45:00.000Z",
    updatedAt: "2025-04-14T14:45:00.000Z",
  },
  {
    _id: "d4f97fa4b0ef4567defa2345",
    hotel: "Hotel Four",
    city: "china",
    address: "china",
    roomType: "Deluxe Family Room",
    pricePerNight: 390,
    amenities: ["Mini Bar", "Mountain View", "Free Parking"],
    images: allrooms_4,
    rating: 5,
    isAvailable: true,
    createdAt: "2025-06-22T09:00:00.000Z",
    updatedAt: "2025-06-22T09:00:00.000Z",
  },
];

export default roomsData;
