import { Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage";
import LoginForm from "./pages/LoginPage";
import SignupForm from "./pages/Signup";
import ItemDetails from "./pages/Itemdetails";
import Myitems from "./pages/Myitems";
import NotFound from "./pages/NotFound";
import ItemForm from "./pages/Itemform";
import Navbar from "./components/Navbar";
import "./App.css";
import LogoutPage from "./pages/LogoutPage";


function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/signup" element={<SignupForm />} />
        <Route path="/items/:id" element={<ItemDetails />} />
        <Route path="/my-items" element={<Myitems />} />
        <Route path="/items/new" element={<ItemForm />} />
        <Route path="/items/:id/edit" element={<ItemForm />} />
        <Route path="/logout" element={<LogoutPage />} />
        {/* Catch-all route for 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
     

export default App;