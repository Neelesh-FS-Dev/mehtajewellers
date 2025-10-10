import React from "react";
import { motion } from "framer-motion";
import {
  Award,
  Users,
  Gem,
  Shield,
  Heart,
  Sparkles,
  Clock,
  MapPin,
} from "lucide-react";

const About = () => {
  const stats = [
    {
      icon: Award,
      number: "30+",
      label: "Years Experience",
      description: "Three decades of excellence in jewelry craftsmanship",
    },
    {
      icon: Users,
      number: "10,000+",
      label: "Happy Customers",
      description: "Satisfied clients worldwide trust our quality",
    },
    {
      icon: Gem,
      number: "500+",
      label: "Unique Designs",
      description: "Exclusive collections crafted with passion",
    },
    {
      icon: Shield,
      number: "100%",
      label: "Quality Guarantee",
      description: "Lifetime warranty on all our products",
    },
  ];

  const values = [
    {
      icon: Heart,
      title: "Passionate Craftsmanship",
      description:
        "Every piece is meticulously handcrafted by our master artisans who pour their heart and soul into creating timeless beauty.",
    },
    {
      icon: Gem,
      title: "Premium Materials",
      description:
        "We source only the finest ethically mined diamonds and premium precious metals for exceptional quality and brilliance.",
    },
    {
      icon: Sparkles,
      title: "Innovative Design",
      description:
        "Blending traditional techniques with contemporary aesthetics to create jewelry that transcends trends and time.",
    },
    {
      icon: Shield,
      title: "Ethical Practices",
      description:
        "Committed to sustainable and responsible sourcing, ensuring our beauty doesn't come at the cost of our planet.",
    },
  ];

  const team = [
    {
      name: "Eleanor Rose",
      role: "Head Designer & Founder",
      image: "/images/team/eleanor.jpg",
      description:
        "With over 30 years in the industry, Eleanor's visionary designs have defined modern luxury jewelry.",
    },
    {
      name: "Marcus Chen",
      role: "Master Goldsmith",
      image: "/images/team/marcus.jpg",
      description:
        "A third-generation goldsmith, Marcus brings traditional techniques to contemporary designs.",
    },
    {
      name: "Isabella Martinez",
      role: "Gemologist",
      image: "/images/team/isabella.jpg",
      description:
        "Isabella ensures every gem meets our rigorous standards for quality and ethical sourcing.",
    },
    {
      name: "David Thompson",
      role: "Creative Director",
      image: "/images/team/david.jpg",
      description:
        "David's innovative vision bridges the gap between classic elegance and modern aesthetics.",
    },
  ];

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
        duration: 0.6,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden bg-gradient-to-br from-primary-50 to-purple-50 dark:from-gray-800 dark:to-gray-900">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>

        <div className="relative px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="mb-6 font-serif text-5xl font-bold text-gray-900 lg:text-6xl dark:text-white">
              Our Story
            </h1>
            <p className="max-w-4xl mx-auto text-xl leading-relaxed text-gray-600 lg:text-2xl dark:text-gray-400">
              For three decades, we've been crafting timeless jewelry that tells
              your story, combining traditional artistry with contemporary
              elegance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid items-center grid-cols-1 gap-16 lg:grid-cols-2"
          >
            <motion.div variants={itemVariants}>
              <h2 className="mb-6 font-serif text-4xl font-bold text-gray-900 dark:text-white">
                A Legacy of Excellence
              </h2>
              <div className="space-y-4 text-lg text-gray-600 dark:text-gray-400">
                <p>
                  Founded in 1994 by Eleanor Rose, LuxeJewels began as a small
                  boutique with a big vision: to create jewelry that transcends
                  trends and becomes family heirlooms.
                </p>
                <p>
                  What started as a single workshop has grown into a renowned
                  atelier where traditional craftsmanship meets innovative
                  design. Each piece tells a story of passion, precision, and
                  enduring beauty.
                </p>
                <p>
                  Today, we continue to honor our founding principles while
                  embracing new technologies and sustainable practices to create
                  jewelry for the modern connoisseur.
                </p>
              </div>

              <div className="flex items-center mt-8 space-x-8 text-sm text-gray-500 dark:text-gray-400">
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4" />
                  <span>New York • Paris • Tokyo</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4" />
                  <span>Since 1994</span>
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="relative">
              <div className="bg-gradient-to-br from-primary-500 to-purple-600 rounded-2xl h-96 lg:h-[500px] flex items-center justify-center">
                <div className="p-8 text-center text-white">
                  <div className="mb-4 text-6xl">✨</div>
                  <h3 className="mb-4 font-serif text-2xl font-bold">
                    Crafting Dreams
                  </h3>
                  <p className="text-lg text-primary-100">
                    Where every piece tells a story
                  </p>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute w-24 h-24 rounded-full -top-4 -left-4 bg-gold-300 opacity-20 animate-pulse"></div>
              <div className="absolute w-32 h-32 delay-1000 rounded-full -bottom-4 -right-4 bg-primary-300 opacity-20 animate-pulse"></div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                className="p-8 text-center bg-white shadow-lg dark:bg-gray-900 rounded-2xl hover-lift"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 mb-4 bg-primary-100 dark:bg-primary-900 rounded-2xl">
                  <stat.icon className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                </div>
                <div className="mb-2 text-3xl font-bold text-gray-900 dark:text-white">
                  {stat.number}
                </div>
                <div className="mb-2 text-lg font-semibold text-gray-700 dark:text-gray-300">
                  {stat.label}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {stat.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="mb-4 font-serif text-4xl font-bold text-gray-900 dark:text-white">
              Our Values
            </h2>
            <p className="max-w-2xl mx-auto text-xl text-gray-600 dark:text-gray-400">
              The principles that guide everything we create and every
              relationship we build.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 gap-8 md:grid-cols-2"
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="p-8 bg-gray-50 dark:bg-gray-800 rounded-2xl hover-lift group"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center w-12 h-12 transition-transform duration-300 bg-primary-500 rounded-xl group-hover:scale-110">
                      <value.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="mb-3 text-xl font-semibold text-gray-900 dark:text-white">
                      {value.title}
                    </h3>
                    <p className="leading-relaxed text-gray-600 dark:text-gray-400">
                      {value.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="mb-4 font-serif text-4xl font-bold text-gray-900 dark:text-white">
              Meet Our Artisans
            </h2>
            <p className="max-w-2xl mx-auto text-xl text-gray-600 dark:text-gray-400">
              The talented individuals behind every LuxeJewels creation
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4"
          >
            {team.map((member, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                className="overflow-hidden bg-white shadow-lg dark:bg-gray-900 rounded-2xl hover-lift group"
              >
                <div className="relative h-48 overflow-hidden bg-gradient-to-br from-primary-400 to-purple-500">
                  <div className="absolute inset-0 transition-all duration-300 bg-black bg-opacity-20 group-hover:bg-opacity-10" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex items-center justify-center w-24 h-24 bg-white rounded-full bg-opacity-20">
                      <Users className="w-12 h-12 text-white opacity-80" />
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="mb-1 text-xl font-semibold text-gray-900 dark:text-white">
                    {member.name}
                  </h3>
                  <p className="mb-3 font-medium text-primary-600 dark:text-primary-400">
                    {member.role}
                  </p>
                  <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                    {member.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600 dark:bg-primary-700">
        <div className="max-w-4xl px-4 mx-auto text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-6 font-serif text-4xl font-bold text-white">
              Ready to Find Your Perfect Piece?
            </h2>
            <p className="max-w-2xl mx-auto mb-8 text-xl text-primary-100">
              Explore our collections and discover jewelry that speaks to your
              story
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href="/shop"
                className="inline-flex items-center justify-center px-8 py-4 font-semibold transition-colors duration-300 bg-white rounded-lg text-primary-600 hover:bg-gray-100"
              >
                Browse Collection
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 font-semibold text-white transition-all duration-300 border-2 border-white rounded-lg hover:bg-white hover:text-primary-600"
              >
                Book Consultation
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
