import React from "react";

function Navbar() {
  return ( 
    <nav className="bg-[#111121] text-white" py-4>
      <div className="flex items-center justify-between w-full max-w-[1232px] mx-auto">
        <div>
          <a href="/">
            <h2>Akbarjon</h2>
          </a>
        </div>
        <div className="flex items-center gap-8">
          <a href="#">About</a>
          <a href="#">Skills</a>
          <a href="#">Projects</a>
          <a href="#">Experience</a>
          <a href="#">Contact</a>
        </div>
        <button className="py-2 px-6 rounded-[14px] bg-[#7C3AED]">Hire Me</button>
      </div>
    </nav>
  );
}

export default Navbar;
