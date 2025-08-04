import React, { useState, useEffect } from "react";

const Footer = ({ isDarkMode }) => {
  const [dateTime, setDateTime] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const updateTime = () => setDateTime(new Date().toLocaleString());
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <footer className="footer bg-white dark:bg-black transition-colors duration-500">
      <div className="text-center py-4">
        {mounted && (
          <div className="text-gray-700 dark:text-gray-300">
            {dateTime}
          </div>
        )}
      </div>

      <div className="border-t border-gray-200 dark:border-gray-700 py-6 text-center sm:flex items-center justify-between mx-[10%] text-gray-600 dark:text-gray-400">
        <p>© 2025 Sumi. All rights reserved.</p>
        <ul className="flex items-center gap-10 justify-center mt-4 sm:mt-0">
          <li>
            <a href="#" target="_blank" rel="noopener noreferrer">
              Github
            </a>
          </li>
          <li>
            <a href="#" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a href="#" target="_blank" rel="noopener noreferrer">
              Twitter
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
