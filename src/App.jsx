import Pnf from "./pages/Pnf"
import Home from "./pages/Home"
import Wishlist from "./pages/Wishlist"
import Footer from "./components/Footer"
import { Route } from "react-router-dom"
import { Routes } from "react-router-dom"
import Cart from "./pages/Cart"
import View from "./pages/View"


function App() {

  return (
    <>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/Wishlist" element={<Wishlist/>}/>
      <Route path="/Cart" element={<Cart/>}/>
      <Route path="/:id/view" element={<View/>}/>
      <Route path="/*" element={<Pnf/>}/>
    </Routes>
    <Footer/>
    </>
  )
}

export default App
