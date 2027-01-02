
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import ProtectedRoute from "./auth/ProtectedRoute";

import Login from "./Components/pages/Login";
import CreateAccount from "./Components/pages/CreateAccount";
import AdminDashboard from "./Components/pages/AdminDashboard";
import AdminSettings from "./Components/admincontents/Settings"
import StudentDashboard from "./Components/pages/StudentDashboard";
import ForgotPassword from "./Components/pages/ForgotPassword";

function App() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        className="relative min-h-screen"
        initial="initial"
        animate="animate"
        exit="exit"
      >
        {/* Motorcycle transition overlay */}
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none"
          variants={{
            initial: {
              opacity: 0,
              x: "-100vw",
            },
            animate: {
              opacity: 0,
              x: "-100vw",
            },
            exit: {
              opacity: [0, 1, 1, 0],
              x: "100vw",
              transition: {
                x: {
                  duration: 1.5,
                  ease: [0.65, 0, 0.35, 1],
                },
                opacity: {
                  duration: 1.5,
                  times: [0, 0.15, 0.8, 1],
                },
              },
            },
          }}
        >
          <div className="relative flex items-center">

            {/* Speed lines */}
            <div className="absolute right-[75%] top-1/2 flex -translate-y-1/2 flex-col gap-2">
              <div className="h-1 w-16 rounded-full bg-blue-400" />
              <div className="h-1 w-24 rounded-full bg-blue-300" />
              <div className="h-1 w-12 rounded-full bg-blue-500" />
            </div>

            {/* Motorcycle facing right */}
            <div className="scale-x-[-1] text-7xl drop-shadow-2xl sm:text-8xl">
              🏍️
            </div>

          </div>
        </motion.div>

        {/* Page transition */}
        <motion.div
          className="min-h-screen"
          variants={{
            initial: {
              opacity: 0,
              scale: 0.98,
            },
            animate: {
              opacity: 1,
              scale: 1,
              transition: {
                duration: 0.45,
                delay: 0.1,
                ease: "easeOut",
              },
            },
            exit: {
              opacity: 0,
              scale: 0.98,
              transition: {
                duration: 0.25,
                ease: "easeIn",
              },
            },
          }}
        >
          <Routes location={location}>
            <Route
              path="/"
              element={<Navigate to="/login" replace />}
            />

            <Route path="/login" element={<Login />} />

            <Route path="/createacc" element={<CreateAccount />} />
             
             <Route path="/settings" element={<AdminSettings />} />

             <Route path="/forgotpassword" element={<ForgotPassword />} />

            <Route element={<ProtectedRoute allowedRole="Admin" />}>
              <Route
                path="/admindashboard"
                element={<AdminDashboard />}
              />
            </Route>

            <Route element={<ProtectedRoute allowedRole="Student" />}>
              <Route
                path="/studentdashboard"
                element={<StudentDashboard />}
              />
            </Route>

            <Route
              path="*"
              element={<Navigate to="/login" replace />}
            />
          </Routes>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default App;
