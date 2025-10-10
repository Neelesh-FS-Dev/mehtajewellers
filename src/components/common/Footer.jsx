import React, { useState } from "react";
import { Facebook, Instagram, Twitter, Mail } from "lucide-react";
import Button from "../ui/Button";

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log("Newsletter subscription:", email);
    setEmail("");
    alert("Thank you for subscribing to our newsletter!");
  };

  return (
    <footer className="text-white bg-gray-900">
      <div className="px-4 py-12 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="mb-4 font-serif text-2xl font-bold">LuxeJewels</h3>
            <p className="max-w-md mb-6 text-gray-400">
              Discover exquisite jewelry pieces crafted with precision and
              passion. Each piece tells a story of elegance and timeless beauty.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Instagram, Twitter].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="p-2 transition-colors duration-300 bg-gray-800 rounded-lg hover:bg-primary-600"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              {["Home", "About", "Shop", "Contact"].map(
                (
                  item // Added About
                ) => (
                  <li key={item}>
                    <a
                      href={`/${item.toLowerCase()}`}
                      className="transition-colors hover:text-white"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="mb-4 text-lg font-semibold">Newsletter</h4>
            <p className="mb-4 text-gray-400">
              Subscribe to get updates on new collections and exclusive offers.
            </p>
            <form onSubmit={handleSubmit} className="space-y-2">
              <div className="flex">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:border-primary-500"
                  required
                />
                <Button type="submit" className="rounded-l-none">
                  <Mail className="w-4 h-4" />
                </Button>
              </div>
            </form>
          </div>
        </div>

        <div className="pt-8 mt-8 text-center text-gray-400 border-t border-gray-800">
          <p>&copy; 2024 LuxeJewels. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
