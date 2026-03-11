import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import About from './components/About'
import ParallaxDivider from './components/ParallaxDivider'
import Services from './components/Services'
import Reviews from './components/Reviews'
import Location from './components/Location'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import siteConfig from './siteConfig'

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrustBar />
      <About />
      <ParallaxDivider
        image={siteConfig.images.parallax1}
        text="Variedad · Comunidad · Confianza"
        sub="El centro comercial que Mañanitas merece — con la calidad que tu familia exige."
      />
      <Services />
      <Reviews />
      <Location />
      <FAQ />
      <CTA />
      <Footer />
      <WhatsAppButton />
    </>
  )
}

export default App
