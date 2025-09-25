import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import { Button } from "./components/Button";
// import "./App.css";

function App() {
  return (
    <div className="flex flex-col bg-white rounded-md shadow-xs py-8 px-2">
      {/* title */}
      <header className="flex justify-between items-center">
        <h3 className="font-semibold text-2xl text-neutral-900">
          Latest Arrivals
        </h3>
        <Button label={"View all"} />
      </header>
      <div>
        {/* product img */}
        <img
          className="h-[225px] w-full rounded-lg object-cover"
          src="https://vaqybtnqyonvlwtskzmv.supabase.co/storage/v1/object/public/e-commerce-track-images/collections/cozy-comfort.jpg"
          alt=""
        />
        {/* product info */}
        <div>
          <span className="text-xs capitalize font-medium text-gray-600">
            black
          </span>
          <h4>Urban Drift Bucket Hat</h4>
        </div>
      </div>
    </div>
  );
}

export default App;
