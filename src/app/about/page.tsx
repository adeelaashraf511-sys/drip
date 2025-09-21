"use client";
import React from "react";
import Image from "next/image";

const About: React.FC = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-white">
      <h1 className="text-3xl font-semibold mb-6">About Us</h1>
      <Image
        src="/about-pic.jpg"
        alt="About Picture"
        width={400}
        height={300}
        className="rounded-lg shadow-md"
      />
      <p className="mt-4 text-gray-600 max-w-xl text-center">
        This page tells you more about us. Built using TypeScript and Tailwind CSS with Next.js.
      </p>
    </main>
  );
};

export default About;
