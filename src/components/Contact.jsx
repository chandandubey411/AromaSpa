import React from "react";

const Contact = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-12 bg-white rounded-lg shadow-md mb-24">
      <h2 className="text-7xl text-[#4CA1A3] font-serif">Contact Us</h2>
      <div className="flex flex-col md:flex-row gap-10">
        {/* Contact Form */}
        <form
          action="https://api.web3forms.com/submit"
          method="POST"
          className="flex-1 bg-[#F2E9E4] p-6 rounded-lg shadow-inner"
        >
          <input
            type="hidden"
            name="access_key"
            value="c23561a3-438d-4fcf-ad75-0485dd797e36"
          />
          {/* Optional extras */}
          <input
            type="hidden"
            name="subject"
            value="New message from Aroma Spa website"
          />
          <input type="checkbox" name="botcheck" className="hidden" />

          <div className="mb-4">
            <label
              htmlFor="name"
              className="block text-green-800 font-medium mb-1"
            >
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              className="w-full p-2 border border-[#F2E9E4] rounded focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="Your Name"
            />
          </div>

          <div className="mb-4">
            <label
              htmlFor="email"
              className="block text-green-800 font-medium mb-1"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="w-full p-2 border border-[#F2E9E4] rounded focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="you@example.com"
            />
          </div>

          <div className="mb-4">
            <label
              htmlFor="phone"
              className="block text-green-800 font-medium mb-1"
            >
              Phone
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              className="w-full p-2 border border-[#F2E9E4] rounded focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="+91 12345 67890"
            />
          </div>

          <div className="mb-6">
            <label
              htmlFor="message"
              className="block text-green-800 font-medium mb-1"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows="4"
              required
              className="w-full p-2 border border-[#F2E9E4] rounded focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="Your message here..."
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#4CA1A3] text-white py-3 rounded hover:bg-green-700 transition"
          >
            Send Message
          </button>
        </form>

        {/* Contact Details */}
        <div className="flex-1 bg-[#F2E9E4] p-6 rounded-lg shadow-inner">
          <h3 className="text-2xl font-semibold text-green-700 mb-6">
            Get in Touch
          </h3>
          <div className="space-y-4 text-green-800 text-lg">
            <div className="flex items-center gap-4">
              <svg
                className="w-6 h-6 text-green-600"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 8l7.89 5.26a3 3 0 003.22 0L21 8m-18 0v8a2 2 0 002 2h14a2 2 0 002-2v-8m-18 0L12 13l7-5"
                ></path>
              </svg>
              <span>spaaroma32@gmail.com </span>
            </div>
            <div className="flex items-center gap-4">
              <svg
                className="w-6 h-6 text-green-600"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 10h3l2 5 4-7 3 6h4"
                ></path>
              </svg>
              <span>+91 9599640720</span>
            </div>
            <div className="flex items-center gap-4">
              <svg
                className="w-6 h-6 text-green-600"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 2c3 0 6 2 6 5 0 7-6 13-6 13S6 14 6 7c0-3 3-5 6-5z"
                ></path>
                <circle cx="12" cy="7" r="2"></circle>
              </svg>
              <span>
                Opposite Aditya Mall, Near Rajhansh Plaza Market, Kala Patthar
                Road, Indrapuram
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
