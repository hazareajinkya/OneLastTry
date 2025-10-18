'use client';
// Enhanced version with video scroll effect and birthday message reveal
// This component handles the main page layout with video scroll integration
import Image from "next/image";
import Navbar from "../components/Navbar";
import VideoScroll from "../components/VideoScroll";
import { useState } from "react";

export default function Home() {
  const [videoScrollDone, setVideoScrollDone] = useState(false);
  return (
    <>
      <Navbar />
      <VideoScroll onScrollEnd={() => setVideoScrollDone(true)} />
      {/* Add a tall div to enable scrolling for the video effect */}
      <div style={{ height: '120vh' }} />
      {videoScrollDone && (
        <div className="flex flex-col gap-24 w-full max-w-6xl mx-auto py-16">
          <section className="bg-white rounded-2xl shadow-2xl p-12 text-center">
            <h2 className="text-4xl font-bold mb-4">Happy Birthday Rutuja</h2>
          </section>
        </div>
      )}
    </>
  );
}
