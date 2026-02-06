import React from "react";
import hotel_1 from "../assets/hotel_1.jpg";
import hotel_2 from "../assets/hotel_2.jpg";
import hotel_3 from "../assets/hotel_3.jpg";
import hotel_4 from "../assets/hotel_4.jpg";
import { FaMapMarkerAlt, FaStar } from "react-icons/fa";

function HotelCard() {
  const hotels = [
    {
      name: "Grand Palace Hotel",
      rating: 4.5,
      location: "New York, USA",
      price: "$120",
      image: hotel_1,
    },
    {
      name: "Sunrise Resort",
      rating: 4.8,
      location: "Santorini, Greece",
      price: "$180",
      image: hotel_2,
    },
    {
      name: "Mountain View Inn",
      rating: 4.6,
      location: "Aspen, USA",
      price: "$150",
      image: hotel_3,
    },
    {
      name: "Ocean Breeze Hotel",
      rating: 4.7,
      location: "Maldives",
      price: "$220",
      image: hotel_4,
    },
  ];

  return (
    <section className="py-12 px-6">
      <h2 className="text-3xl font-bold text-center mb-10"> Featured Hotels</h2>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {hotels.map((hotel, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
          >
            {/* Image */}

            <img
              src={hotel.image}
              alt={hotel.name}
              className="w-full h-48 object-cover"
            />

            {/* Rating badge */}
            <div className="p-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg text-[ #e89755 ]">{hotel.name}</h3>
                <div className="flex items-center text-yellow-500 text-sm">
                  <span className="mr-1">{hotel.rating}</span>
                  <FaStar />
                </div>
              </div>
              <div className="flex items-center text-gray-500 text-sm">
                <FaMapMarkerAlt className="mr-2" />
                <span>{hotel.location}</span>
              </div>
              <div className="flex justify-between items-center pt-2">
                <p className="font-bold text[ #e89755 ]">{hotel.price}</p>
                <button>Book Now</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const StarIcon = ({ className = "" }) => (
  <svg
    className={className}
    viewBox="0 0 20 20"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.959a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.447a1 1 0 00-.364 1.118l1.286 3.959c.3.921-.755 1.688-1.54 1.118l-3.367-2.447a1 1 0 00-1.176 0l-3.367 2.447c-.784.57-1.838-.197-1.54-1.118l1.286-3.959a1 1 0 00-.364-1.118L2.01 9.386c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.959z" />
  </svg>
);

const PinIcon = ({ className = "" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    aria-hidden="true"
  >
    <path d="M12 21s7-4.438 7-11a7 7 0 10-14 0c0 6.562 7 11 7 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);

export default HotelCard;
