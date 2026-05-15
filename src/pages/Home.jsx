import Navbar from '../components/Navbar';
import HeroSlider from '../components/HeroSlider';
import AboutSection from '../components/AboutSection';
import ObjectivesSection from '../components/ObjectivesSection';
import TeamSection from '../components/TeamSection';
import ActivitiesSection from '../components/ActivitiesSection';
import MeetingsSection from '../components/MeetingsSection';
import CtaBanner from '../components/CtaBanner';
import ConductSection from '../components/ConductSection';
import FinanceSection from '../components/FinanceSection';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="min-h-screen bg-bg text-text overflow-x-hidden font-bengali">
      <Navbar />

      <main className="w-full flex flex-col justify-center gap-y-24">
        <HeroSlider />
        <AboutSection />
        <ObjectivesSection />
        <TeamSection />
        <ActivitiesSection />
        <MeetingsSection />
        <CtaBanner />
        <ConductSection />
        <FinanceSection />
      </main>

      <Footer />
    </div>
  );
};

export default Home;
