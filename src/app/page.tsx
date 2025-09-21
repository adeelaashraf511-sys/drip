
"use client";
import React from "react";
import Image from "next/image";

const Home: React.FC = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold mb-6">Welcome to My Website</h1>
      <Image
        src="/home-pic.jpg"
        alt="Home Picture"
        width={400}
        height={300}
        className="rounded-lg shadow-lg"
      />
      <p className="mt-4 text-lg text-gray-700">
        This is the home page made with Next.js 15 + Tailwind CSS.
      </p>
    </main>
  );
};

export default Home;
