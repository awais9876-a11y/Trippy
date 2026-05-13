import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Destination from "../components/Destination";
import Trips from "../components/Trips";
import Footer from "../components/Footer";
function Home() {
  return (
    <>
      <Navbar></Navbar>
      <Hero
        cName="hero"
        heroImg="https://images.unsplash.com/photo-1594495894542-a46cc73e081a?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        title="Your Journey Your Story"
        text="Choose your Destination"
        btnText="Travel Plans"
        URL="/"
        btnClass="show"
      />

      <Destination />

      <Trips />
      <Footer />
    </>
  );
}

export default Home;
