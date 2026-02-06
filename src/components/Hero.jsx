import React from "react";
import hero from "../../src/assets/hotel_3.jpg";
function Hero() {
  const cities = ["Istanbul", "New York", "Oslo", "London", "Beirut"];
  return (
    <div
      className=" relative flex flex-col items-center justify-center p-10 text-white bg-no-repeat bg-cover bg-center h-screen"
      style={{ backgroundImage: `url(${hero})` }}
    >
      <div className="absolute inset-0 bg-black opacity-60"></div>
      <div className="relative z-10">
        <div className="text-center mb-6">
          <h2 className="text-[#e89755] text-4xl mb-3 font-bold">
            Find Your Perfect Stay, Anywhere
          </h2>

          <p className="text-2xl">
            Discover top-rated hotels and exclusive deals around the world. Book
            with ease and start your journey today.
          </p>

          <button className="mt-5">Book Now</button>
        </div>
        <form className="bg-white text-gray-500 rounded-lg px-4 py-3 flex flex-col items-stretch gap-3 mx-auto w-full max-w-sm">
          <div>
            <div className="flex items-center gap-2">
              <svg
                className="w-4 h-4 text-gray-800"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 10h16M8 14h8m-4-7V4M7 7V4m10 3V4M5 20h14a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z"
                />
              </svg>

              <label htmlFor="destinationInput">Destination</label>
            </div>

            <input
              list="destination"
              type="text"
              className="focus:ring-2 focus:ring-blue-500 w-full rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none"
              placeholder="Type here"
              required
            />
            <datalist id="destination">
              {cities?.map((city, index) => (
                <option value={city} key={index} />
              ))}
            </datalist>
          </div>

          <div className="grid grid-cols-2 gap-3 w-full">
            <div>
              <div className="flex items-center gap-2">
                {/* icon */}
                <svg
                  className="w-4 h-4 text-gray-800"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 10h16M8 14h8m-4-7V4M7 7V4m10 3V4M5 20h14a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z"
                  />
                </svg>
                <label htmlFor="checkIn" className="text-xs">
                  Check in
                </label>
              </div>
              <input
                id="checkIn"
                type="date"
                className="focus:ring-2 focus:ring-blue-500 w-full rounded border border-gray-200 px-2 py-1 mt-1 text-xs outline-none"
              />
            </div>

            <div>
              <div className="flex items-center gap-2">
                {/* icon */}
                <svg
                  className="w-4 h-4 text-gray-800"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 10h16M8 14h8m-4-7V4M7 7V4m10 3V4M5 20h14a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z"
                  />
                </svg>
                <label htmlFor="checkOut" className="text-xs">
                  Check out
                </label>
              </div>
              <input
                id="checkOut"
                type="date"
                className="focus:ring-2 focus:ring-blue-500 date-input w-full rounded border border-gray-200 px-2 py-1 mt-1 text-xs outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 w-full">
            <div>
              <div className="flex items-center gap-2">
                {/* icon */}

                <label htmlFor="guests" className="text-xs">
                  Guests
                </label>
              </div>
              <input
                id="guests"
                className="focus:ring-2 focus:ring-blue-500 w-full rounded border border-gray-200 px-2 py-1 mt-1 text-xs outline-none"
              />
            </div>

            <div>
              <div className="flex items-center gap-2">
                {/* icon */}
                <label htmlFor="rooms" className="text-xs">
                  Rooms
                </label>
              </div>
              <input
                id="rooms"
                className="focus:ring-2 focus:ring-blue-500 date-input w-full rounded border border-gray-200 px-2 py-1 mt-1 text-xs outline-none"
              />
            </div>
          </div>
          <div className="text-center">
            <button className="mt-3" type="submit">
              Search Hotels
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Hero;
