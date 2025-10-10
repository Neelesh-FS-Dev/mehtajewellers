import React from "react";
import { motion } from "framer-motion";
import { useProducts } from "../hooks/useProducts";
import HeroBanner from "../components/common/HeroBanner";
import Carousel from "../components/common/Carousel";
import ProductCard from "../components/common/ProductCard";

const Home = () => {
  const { featuredProducts, loading } = useProducts();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <div className="min-h-screen">
      <HeroBanner />

      {/* Featured Products Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="text-center mb-12">
              <h2 className="text-4xl font-serif font-bold text-gray-900 dark:text-white mb-4">
                Featured Collection
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                Handpicked pieces that define elegance and sophistication
              </p>
            </motion.div>

            {loading ? (
              <div className="flex justify-center items-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
              </div>
            ) : (
              <motion.div variants={itemVariants}>
                <Carousel products={featuredProducts} />
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            <div>
              <h2 className="text-4xl font-serif font-bold text-gray-900 dark:text-white mb-6">
                Crafting Timeless Beauty
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                For over three decades, LuxeJewels has been synonymous with
                exceptional craftsmanship and unparalleled quality. Each piece
                is meticulously crafted by our master artisans, combining
                traditional techniques with contemporary design.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                We source only the finest materials, from ethically mined
                diamonds to premium precious metals, ensuring that every
                creation tells a story of luxury and enduring beauty.
              </p>
              <div className="grid grid-cols-2 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                    30+
                  </div>
                  <div className="text-gray-600 dark:text-gray-400">
                    Years Experience
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                    5000+
                  </div>
                  <div className="text-gray-600 dark:text-gray-400">
                    Happy Customers
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-primary-500 to-purple-600 rounded-2xl h-96 lg:h-[500px] flex items-center justify-center">
                <div className="text-white text-center p-8">
                  <div className="text-6xl mb-4">✨</div>
                  <h3 className="text-2xl font-serif font-bold mb-4">
                    Excellence in Every Detail
                  </h3>
                  <p className="text-primary-100">
                    Where artistry meets precision
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
