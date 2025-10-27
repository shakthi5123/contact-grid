import React from "react";
import { FaMapMarkerAlt, FaEnvelope, FaPhone } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-28 mt-5 mb-10 py-10 bg-gray-50"
    >
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-blue-700 mb-6">
          Let&apos;s Make Your Vision a Reality
        </h2>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-12">
          Have questions or ready to take the next step? Reach out to us today,
          and let&apos;s work together to achieve your goals.
        </p>

        {/* Contact Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Location */}
          <div className="bg-white shadow-md rounded-xl p-6 border border-gray-200 hover:shadow-lg transition flex flex-col items-center text-center">
            <FaMapMarkerAlt className="text-3xl text-blue-600 mb-3" />
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Location</h3>
            <p className="text-gray-600">
              S.K House, No 16, 3rd Main Road <br />
              Jaganathapuram, Velachery, Chennai <br />
              600042, India
            </p>
          </div>

          {/* Email */}
          <div className="bg-white shadow-md rounded-xl p-6 border border-gray-200 hover:shadow-lg transition flex flex-col items-center text-center">
            <FaEnvelope className="text-3xl text-blue-600 mb-3" />
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Email</h3>
            <a
              href="mailto:info@teachersareleaders.org"
              className="text-blue-600 font-medium hover:underline"
            >
              info@teachersareleaders.org
            </a>
          </div>

          {/* Phone */}
          <div className="bg-white shadow-md rounded-xl p-6 border border-gray-200 hover:shadow-lg transition flex flex-col items-center text-center">
            <FaPhone className="text-3xl text-blue-600 mb-3" />
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Call</h3>
            <a
              href="tel:+919944040085"
              className="text-blue-600 font-medium hover:underline"
            >
              +91 99440 40085
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}