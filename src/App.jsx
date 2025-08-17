import Header from './components/Header';
import Hero from './components/Hero';
import Challenges from './components/Challenges';
import HowItWorks from './components/HowItWorks';
import Tools from './components/Tools';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-gray-900 text-white min-h-screen font-sans">
      <Header />
      <main>
        <Hero />
        <Challenges />
        <HowItWorks />
        <Tools />
      </main>
      <Footer />
    </div>
  );
}

export default App;