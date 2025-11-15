import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="flex flex-col items-center justify-center bg-[hsl(0,0%,12%)] p-6 rounded-xl">
        <div className="flex flex-col items-center justify-center gap-[10px]">
          <img
            src="/images/oluwaseun.jpeg"
            alt="Oluwaseun"
            className="rounded-full w-[100px] h-[100px] md:w-[80px] md:h-[80px]"
          />
          <div className="flex flex-col items-center justify-center gap-[5px]">
            <h1>Oluwaseun Akinmoyero</h1>
            <p className="text-[hsl(75,94%,57%)] font-[600]">
              Lagos, Nigeria
            </p>
          </div>
          <p className="font-[400]">"Product Manager and content creator."</p>
        </div>
        <div className="flex flex-col gap-4 w-full mt-[10px]">
          <a className="block" href="https://www.notion.so/Barakat-A-Product-Manager-Portfolio-234a5611b2ec806185e4d6ff0bd618c2" target="_blank">
            <button className="bg-[hsl(0,0%,20%)] w-full">Portfolio</button>
          </a>
          <a href="https://www.tiktok.com/@theglobalbao?lang=en" target="_blank">
            <button className="bg-[hsl(0,0%,20%)] w-full">
              Tiktok
            </button>
          </a>
          <a href="https://www.linkedin.com/in/b-a-o?" target="_blank">
            <button className="bg-[hsl(0,0%,20%)] w-full">LinkedIn</button>{" "}
          </a>
          <a href="https://x.com/the_global_bao" target="_blank">
            <button className="bg-[hsl(0,0%,20%)] w-full">Twitter</button>
          </a>
          <a href="https://www.instagram.com/the_global_bao/" target="_blank">
            <button className="bg-[hsl(0,0%,20%)] w-full">Instagram</button>
          </a>
        </div>
      </div>

    </>
  );
}

export default App;
