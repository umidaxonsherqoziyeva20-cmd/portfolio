BrowserRouter;
import Header from "./components/header/Header";
import Ul from "./components/ul/Ul";
import MainSection from "./components/mainSection/MainSection";
import Catagories from "./components/catagories/Catagories";
import Ebook from "./components/ebook/Ebook";
import NewBooks from "./components/newBooks/NewBooks";
import Fbook from "./components/fbook/Fbook";
import Allbooks from "./components/Allbooks/Allbooks";
import Subscribe from "./components/subscribe/Subscribe";
import Blogs from "./components/blogs/Blogs";
import Footer from "./components/footer/Footer";
import { BrowserRouter, Route, Routes, NavLink } from "react-router-dom";
export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <div className="line"></div>
      <Ul />
      <MainSection />
      <Catagories />
      <Ebook />
      <NewBooks />
      <Fbook />
      <Allbooks />
      <Subscribe />
      <Blogs />
      <Footer />
    </BrowserRouter>
  );
}
