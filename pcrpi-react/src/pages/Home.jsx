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
    <>
      <Navbar />
      <HeroSlider />
      <AboutSection />
      <ObjectivesSection />
      <TeamSection />
      <ActivitiesSection />
      <MeetingsSection />
      <CtaBanner />
      <ConductSection />
      <FinanceSection />
      <Footer />
    </>
  );
};

export default Home; 

