"use client";

import { motion } from "framer-motion";
import PageTransition from "@/components/PageTransition";
import { ContactForm, ContactFormData } from "@/components/ContactForm";
import { staggerContainer, fadeInBottomVariants } from "@/lib/animations";

/**
 * Handle form submission
 * In a real application, this would send data to an API endpoint
 */
async function handleFormSubmit(data: ContactFormData): Promise<void> {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 1500));
  
  // Log form data (in production, send to backend)
  console.log("Form submitted:", data);
}

/**
 * Contact Page Component
 * 
 * Features contact form with validation and submission handling
 */
export default function ContactPage() {
  return (
    <PageTransition>
      <main className="min-h-screen bg-gray-50 dark:bg-black py-16 -mx-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="max-w-3xl mx-auto"
          >
            {/* Page Header */}
            <motion.div variants={fadeInBottomVariants} className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                Get in Touch
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Have a question or want to work together? We&apos;d love to hear from you.
              </p>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              variants={fadeInBottomVariants}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
            >
              <div className="text-center p-6 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-primary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Email
                </h3>
                <p className="text-gray-600 dark:text-gray-400">hello@brand.com</p>
              </div>

              <div className="text-center p-6 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-secondary/10 flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-secondary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Phone
                </h3>
                <p className="text-gray-600 dark:text-gray-400">+1 (555) 123-4567</p>
              </div>

              <div className="text-center p-6 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-accent/10 flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-accent"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Location
                </h3>
                <p className="text-gray-600 dark:text-gray-400">San Francisco, CA</p>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              variants={fadeInBottomVariants}
              className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-8 md:p-12"
            >
              <ContactForm onSubmit={handleFormSubmit} />
            </motion.div>

            {/* Additional Info */}
            <motion.div
              variants={fadeInBottomVariants}
              className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400"
            >
              <p>
                We typically respond within 24-48 hours. For urgent inquiries, please call us directly.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </main>
    </PageTransition>
  );
}
