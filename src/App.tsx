import { Routes, Route } from "react-router-dom";

import Login from "./Components/pages/Login";

import AdminDashboard from "./Components/pages/AdminDashboard";
import StudentDashboard from "./Components/pages/StudentDashboard";
import CreateAccount from "./Components/pages/CreateAccount";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/createacc" element={<CreateAccount />} />
      <Route path="/admindashboard" element={<AdminDashboard />} />
      <Route path="/studentdashboard" element={<StudentDashboard />} />
      
      
    </Routes>
  );
}

export default App;