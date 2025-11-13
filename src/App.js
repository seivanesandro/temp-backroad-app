import Hero from './components/hero/Hero';
import Navbar from './components/navBar/Navbar';
import About from './components/about/About';
import Services from './components/services/Services';
import Tour from './components/tour/Tour';
import Footer from './components/footer/Footer';

function App() {
    console.log('hello');

    return (
        <>
            <Navbar />
            <Hero />
            <About />
            <Services />
            <Tour />
            <Footer />
        </>
    );
}

export default App;
