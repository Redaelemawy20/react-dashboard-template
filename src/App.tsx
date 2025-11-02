import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { LoginPage } from "@/pages/LoginPage";
import { ForgetPasswordPage } from "@/pages/ForgetPasswordPage";
import { WelcomePage } from "@/pages/WelcomePage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/forget-password" element={<ForgetPasswordPage />} />
      </Routes>
    </Router>
  );
}

export default App;
