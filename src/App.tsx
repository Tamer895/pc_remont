import Header from "./components/blocks/Header/Header"
import Landing from "./components/blocks/Landing/Landing"
import About from "./components/blocks/About/About"
import Services from "./components/blocks/Services/Services"
import RepairServices from "./components/blocks/RepairServices/RepairServices"
import WhyUs from "./components/blocks/WhyUs/WhyUs"
import Consultation from "./components/blocks/Consultation/Consultation"
import Reviews from "./components/blocks/Reviews/Reviews"
import Contacts from "./components/blocks/Contacts/Contacts"
import Form from "./components/blocks/Form/Form"
import Footer from "./components/blocks/Footer/Footer"

import { useState, useEffect } from "react"
import { AnimatePresence } from 'framer-motion';

function App() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  // Handle form open/close
  useEffect(() => {
  const handleClick = (e: MouseEvent) => {
    const target = e.target as HTMLElement; // уточняем, что target — это элемент DOM
    const id = target.id;

    if (id === "open-fullscreen-form") setIsFormOpen(true);
    if (id === "close-fullscreen-form") setIsFormOpen(false);
  };

  document.addEventListener("click", handleClick);
  return () => document.removeEventListener("click", handleClick);
}, []);

  return (
    <>
      <Header/>
      <main className="w-full m-0 p-0 box-border pb-20">
        <Landing/>
        <About/>
        <Services/>
        <RepairServices/>
        <WhyUs/>
        <Consultation/>
        <Reviews/>
        <Contacts/>
        <AnimatePresence>
          {isFormOpen && <Form setOpen={setIsFormOpen} />}
        </AnimatePresence>
      </main>
      <Footer/>
    </>
  )
}

export default App
