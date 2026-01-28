// src/TypewriterHeading.jsx
import React from "react";

const text = " Welcome  TO Maa Bhawani Enterprises ";

function TypewriterHeading() {
  const [displayed, setDisplayed] = React.useState("");
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    if (index >= text.length) return;

    const id = setInterval(() => {
      setDisplayed((prev) => prev + text[index]);
      setIndex((prev) => prev + 1);
    }, 120); // speed (ms per character)

    return () => clearInterval(id);
  }, [index]);
// style={{background:"#364646", border:"4px solid black", backgroundImage: "url('src/ChatGPT Image Jan 27, 2026, 09_14_56 AM.png')",    backgroundSize: "cover",    backgroundPosition: "center",}}
  return (
    <section   className="min-h-[45vh] flex items-center justify-center text-center px-0" style={{background:"#364646", border:"4px solid black"}}  >
      
      <h1
        className="
          text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold
          bg-gradient-to-r from-amber-300 via-orange-400 to-red-500
          text-transparent bg-clip-text
        "
      >
        {displayed}
        <span className="animate-pulse">|</span>
      </h1>
    </section>
  );
}

export default TypewriterHeading;
