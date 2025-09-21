"use client";
import React from "react";
import Image from "next/image";

const Contact: React.FC = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <h1 className="text-3xl font-semibold mb-6">Contact Us</h1>
      <Image
        src="/contact-pic.jpg"
        alt="Contact Picture"
        width={400}
        height={300}
        className="rounded-lg shadow-md"
      />
      <p className="mt-4 text-gray-700">
        You can reach us through email or social media.
      </p>
    </main>
  );
};

export default Contact;
