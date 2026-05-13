import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Footer from "../components/Footer";
import ContactInfo from "../components/ContactInfo";

function Contact() {
  return (
    <>
      <Navbar></Navbar>
      <Hero
        cName="about"
        heroImg="https://images.unsplash.com/photo-1526761122248-c31c93f8b2b9?q=80&w=1173&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        title="Contact Us"
        btnClass="hide"
      />
      <ContactInfo />
      <Footer />
    </>
  );
}

export default Contact;
