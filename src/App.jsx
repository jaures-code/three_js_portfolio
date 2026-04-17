import Navbar from "./section/navbar.jsx";
import Hero from "./section/hero.jsx";
import About from "./section/About.jsx";
import Projects from "./section/Projects.jsx";
import Clients from "./section/Clients.jsx";
import Contact from "./section/Contact.jsx";
import Footer from "./section/Footer.jsx";
import Experience from "./section/Experience.jsx";

const App = () => {
    return (
        <main className="relative">s
            <Navbar />
            <section id="home">
                <Hero />
            </section>
            <div className="max-w-7xl mx-auto">
                <section id="about">
                    <About />
                </section>
                <section id="work">
                    <Projects />
                </section>
                <Clients />
                <Experience />
                <section id="contact">
                    <Contact />
                </section>
                <Footer />
            </div>
        </main>
    )
}
export default App
