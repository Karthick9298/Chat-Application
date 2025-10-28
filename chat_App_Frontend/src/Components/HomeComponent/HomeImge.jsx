import React ,{ useEffect, useState } from "react";
import homeImg from "/Assets/chatappImage.jpg";

function HomeImage() {
  const fullText = "Let's Connect Together...";
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let idx = 0;
    const interval = setInterval(() => {
      setDisplayed(fullText.slice(0, idx + 1));
      idx++;
      if (idx === fullText.length) clearInterval(interval);
    }, 80); // typing speed in ms
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-8 w-full h-full ">
      <img
        src={homeImg}
        alt="Connect"
        className="w-4/5 max-w-md object-cover mb-8 rounded-3xl shadow-2xl border-4 border-white ring-4 ring-indigo-200 transition-transform duration-300 hover:scale-105"
      />
      <h1 className="text-4xl md:text-5xl font-extrabold text-center text-gray-900 drop-shadow-lg mb-4 min-h-[3.5rem]">
        {displayed}
        <span className="animate-pulse inline-block w-2 h-7 align-middle bg-gray-900 ml-1 rounded"></span>
      </h1>

      <p className="text-lg md:text-xl text-center text-gray-800 max-w-md">
        Join our community and start chatting with friends, family, and colleagues in a secure and friendly environment.
      </p>
    </div>
  );
}

export default HomeImage;