"use client"
import CustomHeading from "@/components/ui/heading/custom-heading";
import React, { useRef, useState, useEffect } from "react";
// import Video1 from '/public/videos/video.mp4'

const videos = [
  "/video1.mp4",
  "/videos/video2.mp4",
  // "/video1.mp4",
  "/videos/video3.mp4",
  "/videos/video4.mp4",
  "/videos/video2.mp4",
  "/video1.mp4",
  "/videos/video3.mp4",
  "/videos/video2.mp4",
  "/videos/video4.mp4",
];


export default function ScrollableVideoGallery() {
  const containerRef = useRef(null);
  const videoRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(null);

  // Duplicate list for infinite scroll illusion
  const loopedVideos = [...videos, ...videos];

  // Observe which video is in focus
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.dataset.index);
          if (entry.isIntersecting) setActiveIndex(index);
        });
      },
      { root: containerRef.current, threshold: 0.6 }
    );

    videoRefs.current.forEach((video) => video && observer.observe(video));

    return () => observer.disconnect();
  }, []);

  // Play/pause depending on focus
  useEffect(() => {
    videoRefs.current.forEach((video, i) => {
      if (!video) return;
      if (i === activeIndex) video.play().catch(() => {});
      else video.pause();
    });
  }, [activeIndex]);

  // Loop logic — reposition scroll when reaching ends
  // useEffect(() => {
  //   const container = containerRef.current;
  //   if (!container) return;

  //   const handleScroll = () => {
  //     const scrollLeft = container.scrollLeft;
  //     const scrollWidth = container.scrollWidth / 2;
  //     const width = container.offsetWidth;

  //     // Jump to start when reaching near the end
  //     if (scrollLeft + width >= scrollWidth * 2 - 10) {
  //       container.scrollLeft = scrollLeft - scrollWidth;
  //     }
  //     // Jump to end when reaching near the start
  //     else if (scrollLeft <= 10) {
  //       container.scrollLeft = scrollLeft + scrollWidth;
  //     }
  //   };

  //   container.addEventListener('scroll', handleScroll);
  //   return () => container.removeEventListener('scroll', handleScroll);
  // }, []);

  // Start in the middle so both directions loop smoothly
  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      const halfScroll = container.scrollWidth / 4;
      container.scrollLeft = halfScroll;
    }
  }, []);

  return (
    <div>
      <CustomHeading text={'Live Shopping'}/>
    <div
      ref={containerRef}
      className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar"
    >
      {loopedVideos.map((src, index) => (
        <div
          key={index}
          className={`flex-none mx-5 w-[280px] h-[500px] rounded-xl overflow-hidden transition-transform duration-300 ease-in-out ${
            activeIndex === index
              ? 'scale-110 shadow-xl z-10'
              : 'scale-100 opacity-80'
          } snap-center`}
        >
          <video
            ref={(el) => (videoRefs.current[index] = el)}
            data-index={index}
            src={src}
            loop
            muted
            playsInline
            className="w-full h-full object-cover rounded-xl"
          />
        </div>
      ))}
    </div>
    </div>
  );
}
