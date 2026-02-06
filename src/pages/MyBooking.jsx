import React from "react";
import allrooms_2 from "../assets/allrooms_2.jpg";
import allrooms_3 from "../assets/allrooms_3.jpg";
export default function MyBooking() {
  const userBookingsData = [
    {
      _id: "bkg_01xa9c7e4bf1452a8def33a1",
      user: "walaa",
      image: allrooms_3,
      hotel: "UrbanStay Central",
      checkInDate: "2025-06-10",
      checkOutDate: "2025-06-12",
      totalPrice: 620,
      guests: 2,
      status: "confirmed",
      paymentMethod: "PayPal",
      isPaid: true,
      __v: 0,
    },
    {
      _id: "bkg_02dcbbf9c3fa4317bbac79f9",
      user: "walaa",
      image: allrooms_2,
      hotel: "Garden Luxe Hotel",
      checkInDate: "2025-07-01",
      checkOutDate: "2025-07-03",
      totalPrice: 780,
      guests: 3,
      status: "cancelled",
      paymentMethod: "Cash",
      isPaid: false,
      __v: 0,
    },
  ];
  return (
    <div className="p-8 pt-60">
      <h1 className="text-3xl font-bold mb-6 text-center">My Bookings</h1>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white shadow-md rounded-xl overflow-hidden">
          <thead className="bg-gray-100">
            <tr className="text-left text-gray-600 uppercase text-sm">
              <th className="py-3 px-4">USER</th>
              <th className="py-3 px-4">Image</th>
              <th className="py-3 px-4">HOTEL</th>
              <th className="py-3 px-4">GUESTS</th>
              <th className="py-3 px-4">CHECK-IN</th>
              <th className="py-3 px-4">CHECK-OUT</th>
              <th className="py-3 px-4">TOTAL PRICE</th>
              <th className="py-3 px-4">STATUS</th>
              <th className="py-3 px-4">PAYMENT</th>
            </tr>
          </thead>
          <tbody>
            {userBookingsData.map((booking) => (
              <tr key={booking._id} className="border-t hover:bg-gray-50">
                <td className="py-3 px-4 font-medium">{booking.user}</td>

                <td className="py-3 px-4">
                  <img
                    className="w-20 h-16 object-cover rounded"
                    src={booking.image}
                  />
                </td>

                <td className="py-3 px-4 font-medium">{booking.hotel}</td>
                <td className="py-3 px-4 font-medium">{booking.guests}</td>
                <td className="py-3 px-4 font-medium">{booking.checkInDate}</td>
                <td className="py-3 px-4 font-medium">
                  {booking.checkOutDate}
                </td>
                <td className="py-3 px-4 font-medium">
                  {booking.totalPrice} $
                </td>

                <td className="py-3 px-4 font-medium">
                  <span
                    className={`px-2 py-1 rounded text-sm ${
                      booking.status === "confirmed"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {booking.status}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span
                    className={`text-sm ${
                      booking.isPaid ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {booking.paymentMethod} {booking.isPaid ? "Paid" : "Unpaid"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
