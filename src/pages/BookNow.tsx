import { motion, AnimatePresence } from "motion/react";
import React, { useState } from "react";
import { CheckCircle2, ChevronRight, ArrowLeft } from "lucide-react";
import { images } from "../data/images";

export function BookNow() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    property: "",
    checkIn: "",
    checkOut: "",
    guests: "1",
    name: "",
    email: "",
    phone: "",
  });

  const nextStep = () => setStep((s) => s + 1);
  const prevStep = () => setStep((s) => s - 1);

  const updateForm = (key: string, value: string) => {
    setFormData({ ...formData, [key]: value });
  };

  const submitForm = (e: React.FormEvent) => {
    e.preventDefault();
    nextStep(); // Move to success step 4
  };

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-[#FBFBF9] min-h-screen"
    >
      <div className="flex flex-col lg:flex-row min-h-screen">
        {/* Left Side: Dynamic Image Area */}
        <div className="w-full lg:w-5/12 hidden lg:block bg-brand-dark fixed top-0 bottom-0 left-0 relative">
          <AnimatePresence mode="wait">
            {formData.property === "kanchipuram" ? (
              <motion.img
                key="kanchipuram"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                src={images.villaExterior}
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : formData.property === "sharavanam" ? (
              <motion.img
                key="sharavanam"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                src={images.aptLiving}
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <motion.img
                key="default"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                src={images.hero}
                className="absolute inset-0 w-full h-full object-cover"
              />
            )}
          </AnimatePresence>
          <div className="absolute inset-0 bg-brand-dark/40" />
          <div className="absolute inset-0 flex flex-col justify-end p-16 pb-24 text-white">
            <span className="text-xs uppercase tracking-[0.2em] font-sans text-brand-gold mb-4">
              RESERVE YOUR STAY
            </span>
            <h2 className="text-5xl font-serif leading-tight">
              THE PERFECT <br />
              <span className="italic">ESCAPE</span>
            </h2>
          </div>
        </div>

        {/* Right Side: Form Area */}
        <div className="w-full lg:w-7/12 lg:ml-auto pt-32 pb-24 px-6 lg:px-24">
          <div className="max-w-xl mx-auto">
            <div className="mb-16">
              <h1 className="text-3xl md:text-4xl font-serif text-brand-dark mb-6">
                Reservation
              </h1>
              <div className="flex flex-wrap items-center space-x-2 text-xs font-sans uppercase tracking-[0.1em] text-gray-400">
                <span
                  className={step >= 1 ? "text-brand-dark font-medium" : ""}
                >
                  1. Property
                </span>
                <ChevronRight className="w-3 h-3" />
                <span
                  className={step >= 2 ? "text-brand-dark font-medium" : ""}
                >
                  2. Dates
                </span>
                <ChevronRight className="w-3 h-3" />
                <span
                  className={step >= 3 ? "text-brand-dark font-medium" : ""}
                >
                  3. Details
                </span>
              </div>
            </div>

            <div className="bg-white p-8 md:p-12 shadow-sm border border-brand-dark/10">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h2 className="text-2xl font-serif text-brand-dark mb-8 text-center">
                      Select a Property
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Property 1 */}
                      <div
                        onClick={() => updateForm("property", "kanchipuram")}
                        className={`cursor-pointer border transition-all duration-300 p-4 flex flex-col group ${
                          formData.property === "kanchipuram"
                            ? "border-brand-gold bg-brand-gold/5"
                            : "border-brand-dark/10 hover:border-brand-dark/30"
                        }`}
                      >
                        <div className="h-40 overflow-hidden mb-4">
                          <img
                            src={images.villaExterior}
                            alt="Kanchipuram"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          />
                        </div>
                        <h3 className="font-serif text-brand-dark text-lg mb-1">
                          Royal Stay Kanchipuram
                        </h3>
                        <p className="text-xs uppercase tracking-widest text-gray-500 font-sans mb-4">
                          Villa & Event Space
                        </p>
                        <div className="mt-auto flex justify-end">
                          <div
                            className={`w-6 h-6 rounded-full border flex items-center justify-center ${formData.property === "kanchipuram" ? "border-brand-gold text-brand-gold" : "border-gray-300 transparent"}`}
                          >
                            {formData.property === "kanchipuram" && (
                              <div className="w-3 h-3 bg-brand-gold rounded-full" />
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Property 2 */}
                      <div
                        onClick={() => updateForm("property", "sharavanam")}
                        className={`cursor-pointer border transition-all duration-300 p-4 flex flex-col group ${
                          formData.property === "sharavanam"
                            ? "border-brand-gold bg-brand-gold/5"
                            : "border-brand-dark/10 hover:border-brand-dark/30"
                        }`}
                      >
                        <div className="h-40 overflow-hidden mb-4">
                          <img
                            src={images.aptLiving}
                            alt="Shantivan"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          />
                        </div>
                        <h3 className="font-serif text-brand-dark text-lg mb-1">
                          Kanchi Shantivan
                        </h3>
                        <p className="text-xs uppercase tracking-widest text-gray-500 font-sans mb-4">
                          Royal Homestay Suite
                        </p>
                        <div className="mt-auto flex justify-end">
                          <div
                            className={`w-6 h-6 rounded-full border flex items-center justify-center ${formData.property === "sharavanam" ? "border-brand-gold text-brand-gold" : "border-gray-300 transparent"}`}
                          >
                            {formData.property === "sharavanam" && (
                              <div className="w-3 h-3 bg-brand-gold rounded-full" />
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-12 flex justify-end">
                      <button
                        disabled={!formData.property}
                        onClick={nextStep}
                        className="px-8 py-3 bg-brand-dark text-white font-sans text-xs uppercase tracking-widest hover:bg-brand-dark/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                      >
                        Continue
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h2 className="text-2xl font-serif text-brand-dark mb-8 text-center">
                      Select Dates & Guests
                    </h2>
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex flex-col space-y-2">
                          <label className="text-xs uppercase tracking-widest font-sans text-gray-500">
                            Check-in Date
                          </label>
                          <input
                            type="date"
                            value={formData.checkIn}
                            onChange={(e) =>
                              updateForm("checkIn", e.target.value)
                            }
                            className="border border-brand-dark/20 p-3 font-sans focus:outline-none focus:border-brand-dark text-brand-dark"
                          />
                        </div>
                        <div className="flex flex-col space-y-2">
                          <label className="text-xs uppercase tracking-widest font-sans text-gray-500">
                            Check-out Date
                          </label>
                          <input
                            type="date"
                            value={formData.checkOut}
                            onChange={(e) =>
                              updateForm("checkOut", e.target.value)
                            }
                            className="border border-brand-dark/20 p-3 font-sans focus:outline-none focus:border-brand-dark text-brand-dark"
                          />
                        </div>
                      </div>
                      <div className="flex flex-col space-y-2">
                        <label className="text-xs uppercase tracking-widest font-sans text-gray-500">
                          Number of Guests
                        </label>
                        <select
                          value={formData.guests}
                          onChange={(e) => updateForm("guests", e.target.value)}
                          className="border border-brand-dark/20 p-3 font-sans focus:outline-none focus:border-brand-dark text-brand-dark w-full"
                        >
                          {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                            <option key={num} value={num}>
                              {num} Guest{num > 1 ? "s" : ""}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="mt-12 flex justify-between">
                      <button
                        onClick={prevStep}
                        className="flex items-center text-xs font-sans uppercase tracking-widest text-gray-500 hover:text-brand-dark transition-colors"
                      >
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back
                      </button>
                      <button
                        disabled={!formData.checkIn || !formData.checkOut}
                        onClick={nextStep}
                        className="px-8 py-3 bg-brand-dark text-white font-sans text-xs uppercase tracking-widest hover:bg-brand-dark/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                      >
                        Continue
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h2 className="text-2xl font-serif text-brand-dark mb-8 text-center">
                      Your Details
                    </h2>
                    <form onSubmit={submitForm} className="space-y-6">
                      <div className="flex flex-col space-y-2">
                        <label className="text-xs uppercase tracking-widest font-sans text-gray-500">
                          Full Name
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => updateForm("name", e.target.value)}
                          className="border border-brand-dark/20 p-3 font-sans focus:outline-none focus:border-brand-dark text-brand-dark"
                          placeholder="e.g. John Doe"
                        />
                      </div>
                      <div className="flex flex-col space-y-2">
                        <label className="text-xs uppercase tracking-widest font-sans text-gray-500">
                          Email Address
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => updateForm("email", e.target.value)}
                          className="border border-brand-dark/20 p-3 font-sans focus:outline-none focus:border-brand-dark text-brand-dark"
                          placeholder="john@example.com"
                        />
                      </div>
                      <div className="flex flex-col space-y-2">
                        <label className="text-xs uppercase tracking-widest font-sans text-gray-500">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => updateForm("phone", e.target.value)}
                          className="border border-brand-dark/20 p-3 font-sans focus:outline-none focus:border-brand-dark text-brand-dark"
                          placeholder="+1 (555) 000-0000"
                        />
                      </div>

                      <div className="mt-12 flex justify-between pt-6 border-t border-brand-dark/10">
                        <button
                          type="button"
                          onClick={prevStep}
                          className="flex items-center text-xs font-sans uppercase tracking-widest text-gray-500 hover:text-brand-dark transition-colors"
                        >
                          <ArrowLeft className="w-4 h-4 mr-2" /> Back
                        </button>
                        <button
                          type="submit"
                          disabled={
                            !formData.name || !formData.email || !formData.phone
                          }
                          className="px-8 py-3 bg-brand-gold text-white font-sans text-xs uppercase tracking-widest hover:bg-[#b09050] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                        >
                          Confirm Booking
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}

                {step === 4 && (
                  <motion.div
                    key="step4"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <CheckCircle2 className="w-20 h-20 text-brand-gold mx-auto mb-6" />
                    <h2 className="text-3xl font-serif text-brand-dark mb-4">
                      Request Received
                    </h2>
                    <p className="text-gray-500 font-sans leading-relaxed mb-8 max-w-md mx-auto">
                      Thank you, {formData.name.split(" ")[0]}. We have received
                      your booking request for
                      <span className="font-medium text-brand-dark">
                        {" "}
                        {formData.property === "kanchipuram"
                          ? "Royal Stay Kanchipuram"
                          : "Kanchi Sharavanam"}
                      </span>
                      . Our team will contact you shortly at {formData.email} to
                      finalize your reservation.
                    </p>
                    <button
                      onClick={() => (window.location.href = "/")}
                      className="px-8 py-3 border border-brand-dark text-brand-dark font-sans text-xs uppercase tracking-widest hover:bg-brand-dark hover:text-white transition-all"
                    >
                      RETURN HOME
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </motion.main>
  );
}
