import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Footer from "../components/Footer";
import Trips from "../components/Trips";

function Service() {
  return (
    <>
      <Navbar></Navbar>
      <Hero
        cName="service"
        heroImg="https://images.unsplash.com/photo-1553697388-94e804e2f0f6?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        title="Services"
        btnClass="hide"
      />
      <Trips></Trips>
      <Footer />
    </>
  );
}

export default Service;
