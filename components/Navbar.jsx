"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

export default function Navbar() {
  // State Mobile Menu
  const [isOpen, setIsOpen] = useState(false);

  // State User Login
  const [user, setUser] = useState(null);

  // Mendapatkan pathname aktif
  const pathname = usePathname();

  // Ambil data user dari localStorage
  useEffect(() => {
    const dataUser = localStorage.getItem("user");

    if (dataUser) {
      setUser(JSON.parse(dataUser));
    }
  }, []);

  // Logout
  const handleLogout = () => {
    // Hapus localStorage
    localStorage.removeItem("user");

    // Redirect login
    window.location.href = "/login";
  };

  // Data Menu
  const menus = [
    {
      name: "Home",
      path: "/",
      icon: "🏠",
    },
    {
      name: "Riwayat",
      path: "/riwayat",
      icon: "📋",
    },
    {
      name: "About",
      path: "/about",
      icon: "ℹ️",
    },
  ];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: 0.7,
        ease: "easeOut",
      }}
      className="sticky top-0 z-50 backdrop-blur-xl bg-white/100 border-b border-white/20 shadow-lg"
    >
      <div className="max-w-10xl mx-auto px-6 m-3">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.div
            initial={{ x: -40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{
              delay: 0.2,
              duration: 0.6,
            }}
            whileHover={{
              scale: 1.03,
            }}
            className="cursor-pointer"
          >
            <h1 className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-700 bg-clip-text text-transparent whitespace-nowrap">
              Aplikasi Pengambilan Barang
            </h1>

            <p className="text-xs text-gray-500 mt-1">
              Dibuat Oleh:{" "}
              <span className="text-blue-700 font-bold">Asriadi, S.PdI.Gr</span>
            </p>
          </motion.div>

          {/* Menu Desktop */}
          <div className="hidden lg:flex items-center gap-3 bg-white/60 backdrop-blur-lg px-3 py-2 rounded-2xl shadow-none border border-white/30">
            {menus.map((menu, index) => {
              // Cek menu aktif
              const isActive = pathname === menu.path;

              return (
                <motion.div
                  key={index}
                  initial={{
                    y: -20,
                    opacity: 0,
                  }}
                  animate={{
                    y: 0,
                    opacity: 1,
                  }}
                  transition={{
                    delay: 0.3 + index * 0.1,
                  }}
                  whileHover={{
                    y: -2,
                    scale: 1.04,
                  }}
                  whileTap={{
                    scale: 0.95,
                  }}
                  className="relative"
                >
                  <Link
                    href={menu.path}
                    className={`relative flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold transition-all duration-300 ${
                      isActive
                        ? "text-white"
                        : "text-gray-700 hover:text-blue-600"
                    }`}
                  >
                    {/* Background Active */}
                    {isActive && (
                      <motion.div
                        layoutId="activeMenu"
                        className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-xl shadow-lg"
                        transition={{
                          type: "spring",
                          stiffness: 300,
                          damping: 25,
                        }}
                      />
                    )}

                    <span className="relative z-10">{menu.icon}</span>

                    <span className="relative z-10">{menu.name}</span>
                  </Link>
                </motion.div>
              );
            })}

            {/* User Info */}
            {user && (
              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.8,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                className="flex items-center gap-3 ml-3 px-4 py-2 rounded-2xl bg-blue-50 border border-blue-100"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center text-white font-bold">
                  {user.nama.charAt(0)}
                </div>

                <div>
                  <h2 className="text-sm font-bold text-gray-800 whitespace-nowrap">
                    {user.nama}
                  </h2>

                  <p className="text-xs text-gray-500">{user.level}</p>
                </div>
              </motion.div>
            )}

            {/* Login / Logout Button */}
            <motion.div
              initial={{
                y: -20,
                opacity: 0,
              }}
              animate={{
                y: 0,
                opacity: 1,
              }}
              transition={{
                delay: 0.7,
              }}
              whileHover={{
                scale: 1.07,
              }}
              whileTap={{
                scale: 0.95,
              }}
            >
              {user ? (
                <button
                  onClick={handleLogout}
                  className="ml-2 bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 text-white px-5 py-2.5 rounded-xl transition duration-300 shadow-lg font-semibold flex items-center gap-2 whitespace-nowrap"
                >
                  🚪 Logout
                </button>
              ) : (
                <Link
                  href="/login"
                  className="ml-2 bg-gradient-to-r from-gray-900 to-gray-700 hover:from-blue-700 hover:to-cyan-600 text-white px-5 py-2.5 rounded-xl transition duration-300 shadow-lg font-semibold flex items-center gap-2 whitespace-nowrap"
                >
                  🔐 Login
                </Link>
              )}
            </motion.div>
          </div>

          {/* Mobile Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.1 }}
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-3xl text-gray-700"
          >
            {isOpen ? "✕" : "☰"}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{
                opacity: 0,
                height: 0,
              }}
              animate={{
                opacity: 1,
                height: "auto",
              }}
              exit={{
                opacity: 0,
                height: 0,
              }}
              transition={{
                duration: 0.3,
              }}
              className="md:hidden overflow-hidden"
            >
              <div className="pb-6 pt-2 flex flex-col gap-3">
                {/* User Mobile */}
                {user && (
                  <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-2xl">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center text-white font-bold">
                      {user.nama.charAt(0)}
                    </div>

                    <div>
                      <h2 className="font-bold text-gray-800">{user.nama}</h2>

                      <p className="text-sm text-gray-500">{user.level}</p>
                    </div>
                  </div>
                )}

                {menus.map((menu, index) => {
                  const isActive = pathname === menu.path;

                  return (
                    <motion.div
                      key={index}
                      initial={{
                        x: -30,
                        opacity: 0,
                      }}
                      animate={{
                        x: 0,
                        opacity: 1,
                      }}
                      transition={{
                        delay: index * 0.1,
                      }}
                    >
                      <Link
                        href={menu.path}
                        onClick={() => setIsOpen(false)}
                        className={`flex items-center gap-3 px-5 py-4 rounded-2xl font-semibold transition-all duration-300 ${
                          isActive
                            ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg"
                            : "bg-white/70 text-gray-700 hover:bg-blue-50"
                        }`}
                      >
                        <span className="text-xl">{menu.icon}</span>

                        <span>{menu.name}</span>
                      </Link>
                    </motion.div>
                  );
                })}

                {/* Login / Logout Mobile */}
                <motion.div
                  initial={{
                    x: -30,
                    opacity: 0,
                  }}
                  animate={{
                    x: 0,
                    opacity: 1,
                  }}
                  transition={{
                    delay: 0.4,
                  }}
                >
                  {user ? (
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-red-500 to-red-700 text-white px-5 py-4 rounded-2xl transition duration-300 shadow-lg font-semibold"
                    >
                      🚪 Logout
                    </button>
                  ) : (
                    <Link
                      href="/login"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center justify-center gap-2 bg-gradient-to-r from-gray-900 to-gray-700 hover:from-blue-700 hover:to-cyan-600 text-white px-5 py-4 rounded-2xl transition duration-300 shadow-lg font-semibold"
                    >
                      🔐 Login
                    </Link>
                  )}
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
