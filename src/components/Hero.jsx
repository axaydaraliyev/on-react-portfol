import React from "react";
import Image from "../assets/Container.png";
import Linked from "../assets/lin.svg";
import Github from "../assets/git.svg";
import Telegram from "../assets/tg.svg";

function Hero() {
  return (
    <section className="bg-linear-to-t from-[#1A1A2E] to-[#0F0F1E]">
      <div className="align-center flex items-centre justify-between">
        <div>
          <div className="py-2.5 px-[17px] max-w-[201px] whitespace-nowrap mb-8 rounded-2xl bg-[#7C3AED1A] border bg-rgba(124 58 237, o.3) text-[#7C3AED] text-center">
            👋 Hello, I'm Alex
          </div>
          <h1 className="text-7xl leading-[72px] text-white w-[365px] mb-[13px]">
            Frontend Developer
          </h1>
          <p className="text-white leading-8 text-2xl mb-8">
            I build interactive and responsive web experiences.
          </p>
          <div className="flex items-center gap-4">
            <a href="#">
              <button className="py-3.5 px-[31px] rounded-2xl border-[#7C3AED] bg-[#7C3AED]">
                View My Work
              </button>
            </a>
            <a href="#">
              <button className="py-3.5 px-[31px] rounded-2xl border-[#7C3AED] bg-white">
                Contact Me
              </button>
            </a>
          </div>
          <div className="flex  mt-4 w-max-[612px] gap-2">
            <a href="#">
              <img src={Linked} alt="" />
            </a>
            <a href="#">
              <img src={Github} alt="" />
            </a>
            <a href="#">
              <img src={Telegram} alt="" />
            </a>
          </div>
        </div>
        <div className="w-1024px">
          {/* Rasm qismi uchun  */}
          <img src={Image} alt="img" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
