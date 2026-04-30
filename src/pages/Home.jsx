import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  Play,
  Calendar,
  MessageSquare,
  ChevronRight,
  Check,
  Star,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";
import { Helmet, HelmetProvider } from 'react-helmet-async';

export default function Home() {
  const { user } = useAuth();
  const [hoveredFeature, setHoveredFeature] = useState(null);

  const features = [
    {
      title: "CONNECT🔗",
      description:
        "Find your vibe. Build your tribe.Step into a space where connections spark instantly — meet like-minded people and start something amazing together. Ever met someone online and thought, “Why weren’t we doing this sooner?” That’s what Zync is about — helping you find your people without the awkward “uh, hi…” phase. Whether it’s for a project, a passion, or just good vibes, Zync helps you click with the right crowd in seconds. Because connections shouldn’t feel forced — they should just Zync. 💫",
      color: "text-green-600",
      gradient:
        "from-purple-400/20 to-purple-500",
    },
    {
      title: "COLLABORATE🤝",
      description:
       "Where teams click.Turn connections into chemistry — form perfect teams effortlessly and watch collaboration flow naturally. Forget endless group chats that go nowhere. With Zync, you’re not just finding teammates — you’re forming dream teams. We make teaming up feel natural, fun, and drama-free (well, mostly 😜). Build squads that vibe, brainstorms that boom, and projects that actually get done — or at least started with a meme.",
      color: "text-green-600 dark:text-green-400",
      gradient:
        "from-purple-500/20 to-purple-600",
    },
    {
      title: " COMMUNICATE💬",
      description:
        "Talk less, mean more.Stay effortlessly in sync — smooth, clear, and smart communication that keeps every connection alive.  We get it — too many platforms, too little sense. That’s why Zync keeps your convos smooth, smart, and in one place. No missed messages, no ghosting, no “wait who said that?” moments. Just clean, crisp, meme-friendly communication that keeps your team in sync and your sanity intact. 😎",
      color: "text-purple-600 dark:text-purple-400",
      gradient:
        "from-purple-600/20 to-purple-700",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Team Up - Home</title>
        <meta
          name="description"
          content="Welcome to Team Up - Start collaborating with your team"
        />
      </Helmet>

      <div className="mt-20 dark:bg-gray-900 transition-colors duration-200">
       <div className="min-h-screen bg-gradient-to-br from-purple-100 to-white dark:from-purple-900 dark:to-gray-800 overflow-hidden transition-colors duration-200">
          {/* Hero Section */}
          <motion.section
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="container mx-auto px-4 py-20 text-center relative"
          >
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-purple-200/20 to-white/10 dark:from-purple-900/10 dark:to-gray-900/5 -z-10 opacity-50"></div>


            <div className="max-w-4xl mx-auto relative">
              <motion.h1
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="text-4xl font-extrabold tracking-tight sm:text-6xl leading-tight"
              >
               <span className="text-purple-800">ZYnX</span><br/>The Team Collaborative Platform
              </motion.h1>
              <p>Zeal. Youth. Network. Xploration</p>

              <p className="mx-auto text-xl text-gray-600 dark:text-gray-300 mt-6 mb-10 leading-relaxed">
                A platform for students to Team-Up, connect confidently and never loose golden oppurtunities that can shape career growth.
              </p>

              <div className="flex justify-center space-x-4">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  {user ? (
                    <Link to="/teams">
                      <button className="px-6 py-3 rounded-lg bg-purple-800 text-white font-semibold shadow-lg hover:shadow-xl transition-all group">
                        Watch Demo
                        <Play className="ml-2 h-5 w-5 inline-block group-hover:rotate-12 transition-transform" />
                      </button>
                    </Link>
                  ) : (
                    <Link to="/login">
                      <button className="px-6 py-3 rounded-lg bg-blue-600 text-white font-semibold shadow-lg hover:shadow-xl transition-all group">
                        Get Started
                        <Users className="ml-2 h-5 w-5 inline-block group-hover:scale-110 transition-transform" />
                      </button>
                    </Link>
                  )}
                </motion.div>
              </div>
            </div>
          </motion.section>

          {/* Features Section */}
          <section className="container mx-auto px-4 py-16">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {features.map(({title, description, color, gradient }) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  whileHover={{ scale: 1.05 }}
                  className={`bg-gradient-to-br ${gradient} rounded-2xl p-6 shadow-md hover:shadow-xl transition-all transform relative overflow-hidden group`}
                  onMouseEnter={() => setHoveredFeature(title)}
                  onMouseLeave={() => setHoveredFeature(null)}
                >
                  <div className="absolute top-0 right-0 opacity-10 group-hover:opacity-20 transition-opacity">
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3 relative z-10">
                    {title}
                  </h3>
                  <p className="text-grey-200 leading-relaxed relative z-10">
                    {description}
                  </p>
                  {hoveredFeature === title && (
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="absolute bottom-4 right-4 text-blue-600 dark:text-blue-400"
                    >
                      <ChevronRight className="h-6 w-6" />
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </section>

          {/* CTA Section */}
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-r  text-purple py-20 relative overflow-hidden"
          >
            <div className="container mx-auto px-4 text-center relative z-10">
              <motion.h2
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                className="text-4xl text-blue-800 font-bold mb-6 flex justify-center items-center"
              >
                About Us:
                <Star className="ml-4 text-yellow-300 animate-pulse" />
              </motion.h2>

              <p className="mx-auto max-w-2xl text-xl  mb-10">
                Hey there, we’re Zync — where awkward DMs turn into dream teams 😎
No more “anyone up for collab?” posts — just pure connection vibes.
Find your people, form your squad, and stay totally in sync (yep, that’s why it’s Zync).
We make teaming up feel less like work and more like a group chat that actually gets things done.
              </p>

              <div className="flex justify-center">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  {user ? (
                    <Link to="/profile">
                      <button className="px-6 py-3 rounded-lg bg-white text-blue-700 font-semibold shadow-lg hover:shadow-xl transition-all group">
                        Complete Your Profile
                        <Check className="ml-2 h-5 w-5 inline-block group-hover:scale-125 transition-transform" />
                      </button>
                    </Link>
                  ) : (
                    <Link to="/login">
                      <button className="px-6 py-3 rounded-lg bg-white text-blue-700 font-semibold shadow-lg hover:shadow-xl transition-all group">
                        Sign Up Now
                        <Users className="ml-2 h-5 w-5 inline-block group-hover:scale-125 transition-transform" />
                      </button>
                    </Link>
                  )}
                </motion.div>
              </div>
            </div>
          </motion.section>

          {/* Footer Section */}
          <footer className="bg-purple-800  border-t border-gray-200 dark:border-gray-700 transition-colors duration-200">
            <div className="container mx-auto px-4 py-12">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {/* Company Info */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4">
                    Team Up
                  </h3>
                  <p className="text-white text-sm">
                    Connecting students for successful hackathon collaborations.
                  </p>
                </div>

                {/* Quick Links */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4">
                    Quick Links
                  </h3>
                  <ul className="space-y-2">
                    <li>
                      <Link
                        to="/teams"
                        className="text-white hover:text-blue-600 text-sm"
                      >
                        Find Teams
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/profile"
                        className="text-white hover:text-blue-600 text-sm"
                      >
                        Profile
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/chat"
                        className="text-white hover:text-blue-600 text-sm"
                      >
                        Messages
                      </Link>
                    </li>
                  </ul>
                </div>

                {/* Resources */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4">
                    Resources
                  </h3>
                  <ul className="space-y-2">
                    <li>
                      <a href="#" className="text-white hover:text-blue-600 text-sm">
                        Help Center
                      </a>
                    </li>
                    <li>
                      <a href="#" className="text-white hover:text-blue-600 text-sm">
                        Guidelines
                      </a>
                    </li>
                    <li>
                      <a href="#" className="text-white hover:text-blue-600 text-sm">
                        FAQ
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Contact */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4">
                    Contact
                  </h3>
                  <ul className="space-y-2 text-sm text-white">
                    <li>Email: ZYnX@gmail.com</li>
                    <li>
                      <a
                        href="www.linkedin.com/in/sruj-na2005"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-blue-600"
                      >
                        LinkedIn: ZYnX
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="border-t border-gray-200 dark:border-gray-700 mt-8 pt-8 text-center">
                <p className="text-white text-sm">
                  © {new Date().getFullYear()} Team Up. All rights reserved.
                </p>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </>
  );
}
