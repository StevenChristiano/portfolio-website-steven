"use client";
import { useState } from "react";
import { FiMail, FiGithub, FiLinkedin, FiSend } from "react-icons/fi";
import Image from "next/image";

export default function ContactSection() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      alert("Message sent! (demo only)");
      setLoading(false);
    }, 1200);
  };

  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-6 bg-linear-to-b from-gray-900 to-gray-950">
      <div className="max-w-4xl w-full grid md:grid-cols-2 ml-40 gap-5">

        {/* LEFT PANEL — Title & Social */}
        <div className="text-left space-y-6 flex flex-col justify-center">
          <h1 className="text-4xl font-bold text-blue-400">
            Get in Touch
          </h1>

          <p className="text-gray-300">
            Have a project, idea, or just want to say hello?  
            I’m always happy to connect!
          </p>

          {/* Social Panel */}
          <div className="space-y-3 pt-4">
            
            <a
              href="https://mail.google.com/mail/u/0/#inbox?compose=new"
              className="flex items-center gap-3 hover:text-blue-400 transition"
            >
              <FiMail /> stevenc1707@gmail.com
            </a>

            <a
              href="https://github.com/StevenChristiano"
              target="_blank"
              className="flex items-center gap-3 hover:text-blue-400 transition"
            >
              <FiGithub /> Github
            </a>

            <a
              href="https://www.linkedin.com/in/liem-steven-christiano-hartono-a9718132b/"
              target="_blank"
              className="flex items-center gap-3 hover:text-blue-400 transition"
            >
              <FiLinkedin /> LinkedIn
            </a>
          </div>
        </div>

        {/* RIGHT PANEL — Form */}
        <div className="flex items-center justify-center flex-col">
          {/* <video
            src="/demo-video.mp4"  // ganti ke video / gif kamu
            autoPlay
            loop
            muted
            playsInline
            className="rounded-lg shadow-lg max-h-80 object-cover"
          /> */}

          <img
            src="https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHc3b25mdjhweXh4dzJzcXg0eXRrbXN4eGxreDZ4ZmN3cHJpZDdzdyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/nMy8HTFQRWpudNwbxQ/giphy.gif"
            alt="demo"
            width={400}
            height={300}
            className="rounded-lg shadow-lg object-cover"
          />
          <a href="https://giphy.com/adieloart" className="text-gray-700 hover:text-gray-400">Credit:@adieloart</a>
        </div>
      </div>
    </section>
  );
}

