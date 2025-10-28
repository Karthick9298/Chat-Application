import React, { useState } from "react";
import HomeImage from "./HomeImge";
import Login from "../AuthPages/Login";
import SignUp from "../AuthPages/SignUp";

function HomeComponent() {
  const [showSignUp, setShowSignUp] = useState(false);

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gradient-to-br from-gray-900 via-gray-100 to-indigo-200">
      {/* Left: HomeImage */}
      <div className="w-full md:w-2/3 flex items-center justify-center">
        <HomeImage />
      </div>
      {/* Right: Login or SignUp */}
      <div className="w-full md:w-1/2 flex items-center justify-center">
        {showSignUp ? (
          <SignUp onSwitchToLogin={() => setShowSignUp(false)} />
        ) : (
          <Login onSwitchToSignUp={() => setShowSignUp(true)} />
        )}
      </div>
    </div>
  )
}

export default HomeComponent;