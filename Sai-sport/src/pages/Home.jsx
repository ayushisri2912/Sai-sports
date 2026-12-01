import Hero from "../components/home/Hero";
import AboutSection from "../components/home/AboutSection";
import Achievements from "../components/home/Achievements";
import ClientsSection from "../components/home/ClientsSection";

const Home = () => {
  return (
    <main>
      <Hero />
      <AboutSection />
      <Achievements />
      <ClientsSection />
    </main>
  );
};

export default Home;
