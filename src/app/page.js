import About from "./components/about";
import Contact from "./components/contact";
import Donation from "./components/donation";
import Footer from "./components/footer";
import Header from "./components/Header";
import Hero from "./components/hero";
import Project from "./components/project";

export default function Home() {
  return (
   <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white" dir="rtl">
    <Header />
    <Hero/>
    <Donation />
    <About/>
    <Project/>
    {/* <Contact /> */}
    <Footer/>
   </div>
  );
}
