import ErrorPage from "./components/pages/ErrorPage.jsx";
import LoginPage from "./components/pages/login/LoginPage.jsx"
import OrderPage from "./components/pages/OrderPage.jsx"
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {

  return (
    <>
        

          {/* Routes */}
          <Routes>
            <Route path="*" element={<ErrorPage />} />
            <Route path="/" element={<LoginPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/order/:username" element={<OrderPage />} />

          </Routes>

    </>
  )
}

export default App
