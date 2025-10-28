import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomeComponent from "./Components/HomeComponent/HomeComponent";
import SignUp from "./Components/AuthPages/SignUp";
import ProtectedRoute from "./Components/Protect/ProtectRoute"
import ChatContainer from "./Components/ChatContainer/ChatContainer";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeComponent />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/chat" 
        element={
          <ProtectedRoute>
            <ChatContainer/>
          </ProtectedRoute>
        }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;