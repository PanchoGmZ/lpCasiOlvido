import { useState, useEffect } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { EffectCreative, Autoplay, Pagination, Navigation } from 'swiper/modules'
import { 
  Settings, Stethoscope, HardHat, Microscope,
  MapPin, Clock, Smartphone, Zap, Phone, ArrowRight, BatteryCharging, Bell, Menu, X
} from 'lucide-react'
import 'swiper/css'
import 'swiper/css/effect-creative'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import './App.css'

// URLs de imágenes actualizadas
const products = [
  {
    id: 1,
    name: 'Calculadora Científica',
    description: 'Matemáticas, Física, Estadística',
    image: 'https://png.pngtree.com/png-clipart/20250503/original/pngtree-scientific-calculator-png-image_20934727.png',
    price: 'Bs. 5/día',
    category: 'ingenieria'
  },
  {
    id: 2,
    name: 'Uniforme EPP',
    description: 'Seguridad Industrial, Construcción',
    image: 'https://sidemaq.com.bo/wp-content/uploads/2024/09/camisa-de-trabajo-con-reflectivos.webp',
    price: 'Bs. 10/día',
    category: 'seguridad'
  },
  {
    id: 3,
    name: 'Bata Médica',
    description: 'Medicina, Enfermería, Laboratorio',
    image: 'https://png.pngtree.com/png-clipart/20250609/original/pngtree-professional-white-lab-coat-png-image_21144783.png',
    price: 'Bs. 10/día',
    category: 'salud'
  },
  {
    id: 4,
    name: 'Multímetro Digital',
    description: 'Electrónica, Electricidad',
    image: 'https://png.pngtree.com/png-clipart/20240214/original/pngtree-isolated-digital-multimeter-multitester-photo-png-image_14307202.png',
    price: 'Bs. 5/día',
    category: 'ingenieria'
  },
  {
    id: 5,
    name: 'Cargador de Laptop',
    description: 'Para todas las marcas',
    image: 'https://techmediard.com/wp-content/uploads/2023/06/92716.png',
    price: 'Bs. 5/día',
    category: 'electronica'
  },
  {
    id: 6,
    name: 'Cargador de Teléfono',
    description: 'USB-C, Lightning, Micro USB',
    image: 'https://png.pngtree.com/png-vector/20250619/ourmid/pngtree-a-3d-charger-with-cable-icon0n-realistic-png-image_16551830.png',
    price: 'Bs. 3/día',
    category: 'electronica'
  },
  {
    id: 7,
    name: 'Casco de Seguridad',
    description: 'Construcción, Industria',
    image: 'https://png.pngtree.com/png-clipart/20230504/original/pngtree-hard-hat-helmet-white-png-image_9141254.png',
    price: 'Bs. 5/día',
    category: 'seguridad'
  }
]

const categories = [
  { id: 1, name: 'Ingeniería', icon: 'settings', count: 15, color: '#2563EB' },
  { id: 2, name: 'Medicina', icon: 'stethoscope', count: 12, color: '#0EA5E9' },
  { id: 3, name: 'Seguridad', icon: 'hardhat', count: 10, color: '#0284C7' },
  { id: 4, name: 'Laboratorio', icon: 'microscope', count: 10, color: '#3B82F6' },
  { id: 5, name: 'Electrónica', icon: 'battery', count: 9, color: '#1D4ED8' }
]

const topRentals = [
  { id: 1, name: 'Calculadora Científica', rentals: 18, image: 'https://png.pngtree.com/png-clipart/20250503/original/pngtree-scientific-calculator-png-image_20934727.png' },
  { id: 2, name: 'Cargador de Laptop', rentals: 15, image: 'https://techmediard.com/wp-content/uploads/2023/06/92716.png' },
  { id: 3, name: 'Multímetro Digital', rentals: 12, image: 'https://png.pngtree.com/png-clipart/20240214/original/pngtree-isolated-digital-multimeter-multitester-photo-png-image_14307202.png' },
  { id: 4, name: 'Cargador de Celular', rentals: 9, image: 'https://png.pngtree.com/png-vector/20250619/ourmid/pngtree-a-3d-charger-with-cable-icon0n-realistic-png-image_16551830.png' }
]

function App() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const [activeSection, setActiveSection] = useState('inicio')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const scrollToSection = (e, sectionId) => {
    e.preventDefault()
    setActiveSection(sectionId)
    setMobileMenuOpen(false)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const getCategoryIcon = (iconName) => {
    const iconProps = { size: 32, strokeWidth: 1.5 }
    switch(iconName) {
      case 'settings': return <Settings {...iconProps} />
      case 'stethoscope': return <Stethoscope {...iconProps} />
      case 'hardhat': return <HardHat {...iconProps} />
      case 'microscope': return <Microscope {...iconProps} />
      case 'battery': return <BatteryCharging {...iconProps} />
      default: return <Settings {...iconProps} />
    }
  }

  return (
    <div className="app">
      {/* Formas decorativas de fondo */}
      <div className="bg-shape bg-shape-1"></div>
      <div className="bg-shape bg-shape-2"></div>
      <div className="bg-shape bg-shape-3"></div>

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          <span className="logo-icon">
            <Bell size={24} />
          </span>
          <span className="logo-text">Casi lo olvido</span>
        </div>
        
        <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        
        <ul className={`nav-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
          <li><a href="#inicio" onClick={(e) => scrollToSection(e, 'inicio')} className={activeSection === 'inicio' ? 'active' : ''}>Inicio</a></li>
          <li><a href="#categorias" onClick={(e) => scrollToSection(e, 'categorias')} className={activeSection === 'categorias' ? 'active' : ''}>Categorías</a></li>
          <li><a href="#populares" onClick={(e) => scrollToSection(e, 'populares')} className={activeSection === 'populares' ? 'active' : ''}>Lo más alquilado</a></li>
          <li><a href="#catalogo" onClick={(e) => scrollToSection(e, 'catalogo')} className={activeSection === 'catalogo' ? 'active' : ''}>Catálogo</a></li>
          <li><a href="#contacto" onClick={(e) => scrollToSection(e, 'contacto')} className={activeSection === 'contacto' ? 'active' : ''}>Contacto</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="hero">
        <div className={`hero-content ${isVisible ? 'animate-in' : ''}`}>
          <p className="tagline">¿Olvidaste algo?</p>
          <h1 className="hero-title">¡TE SALVAMOS!</h1>
          <p className="hero-subtitle">Alquiler express para estudiantes UPDS</p>
          
          <p className="hero-description">
            No pierdas tu clase por olvidar tu material. Alquilamos calculadoras, batas, 
            equipos de seguridad y más. ¡Estamos cerca del campus!
          </p>
          
          <button className="cta-btn">
            Alquilar Ahora
            <ArrowRight size={20} />
          </button>

          <a href="https://wa.me/+59165829926" target="_blank" rel="noopener noreferrer" className="contact-info">
            <Phone size={18} />
            <div>
              <p className="contact-label">WhatsApp rápido</p>
              <p className="contact-number">+591 65829926</p>
            </div>
          </a>
        </div>

        <div className="hero-carousel">
          <div className="discount-badge">
            <span className="discount-value">{products[activeIndex].price}</span>
            <span className="discount-text">desde</span>
          </div>

          <div className="slide-counter">
            <span className="current">0{activeIndex + 1}</span>
          </div>

          <Swiper
            modules={[EffectCreative, Autoplay, Pagination, Navigation]}
            effect="creative"
            creativeEffect={{
              prev: {
                shadow: false,
                translate: ['-120%', 0, -500],
                rotate: [0, 0, -15],
                opacity: 0
              },
              next: {
                shadow: false,
                translate: ['120%', 0, -500],
                rotate: [0, 0, 15],
                opacity: 0
              }
            }}
            speed={800}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true
            }}
            navigation={true}
            loop={true}
            onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
            className="product-swiper"
          >
            {products.map((product) => (
              <SwiperSlide key={product.id}>
                <div className="product-slide">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="product-image"
                  />
                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Categorías Section */}
      <section id="categorias" className="section categories-section">
        <div className="section-header">
          <h2 className="section-title">Categorías</h2>
          <p className="section-subtitle">Encuentra lo que necesitas por carrera</p>
        </div>
        
        <div className="categories-grid">
          {categories.map((cat) => (
            <div key={cat.id} className="category-card" style={{'--accent-color': cat.color}}>
              <span className="category-icon" style={{color: cat.color}}>
                {getCategoryIcon(cat.icon)}
              </span>
              <h3>{cat.name}</h3>
              <p>{cat.count} productos disponibles</p>
            </div>
          ))}
        </div>
      </section>

      {/* Lo más alquilado Section */}
      <section id="populares" className="section popular-section">
        <div className="section-header">
          <h2 className="section-title">Lo más alquilado</h2>
          <p className="section-subtitle">Los favoritos de los estudiantes UPDS</p>
        </div>
        
        <div className="popular-grid">
          {topRentals.map((item, index) => (
            <div key={item.id} className="popular-card">
              <span className="popular-rank">#{index + 1}</span>
              <img src={item.image} alt={item.name} />
              <div className="popular-info">
                <h3>{item.name}</h3>
                <p>{item.rentals} alquileres por semana</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Catálogo Section */}
      <section id="catalogo" className="section catalog-section">
        <div className="section-header">
          <h2 className="section-title">Catálogo Completo</h2>
          <p className="section-subtitle">Todos nuestros productos disponibles para alquiler</p>
        </div>
        
        <div className="catalog-grid">
          {products.map((product) => (
            <div key={product.id} className="catalog-card">
              <div className="catalog-image">
                <img src={product.image} alt={product.name} />
              </div>
              <div className="catalog-info">
                <h3>{product.name}</h3>
                <p className="catalog-description">{product.description}</p>
                <div className="catalog-footer">
                  <span className="catalog-price">{product.price}</span>
                  <button className="catalog-btn">Alquilar</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contacto Section */}
      <section id="contacto" className="section contact-section">
        <div className="section-header">
          <h2 className="section-title">Contáctanos</h2>
          <p className="section-subtitle">Estamos cerca de ti, en la UPDS</p>
        </div>
        
        <div className="contact-grid">
          <div className="contact-card">
            <div className="contact-icon">
              <MapPin size={32} />
            </div>
            <h3>Ubicación</h3>
            <p>Campus UPDS Tarija</p>
            <p>Tarija, Bolivia</p>
          </div>
          
          <div className="contact-card">
            <div className="contact-icon">
              <Clock size={32} />
            </div>
            <h3>Horario</h3>
            <p>Lunes a Viernes</p>
            <p>7:00 AM - 10:00 PM</p>
            <p>Sábados: 8:00 AM - 12:00 PM</p>
          </div>
          
          <div className="contact-card">
            <div className="contact-icon">
              <Smartphone size={32} />
            </div>
            <h3>Contacto Rápido</h3>
            <p>WhatsApp: +591 65829926</p>
          </div>
          
          <div className="contact-card highlight">
            <div className="contact-icon">
              <Zap size={32} />
            </div>
            <h3>¿Emergencia?</h3>
            <p>Escríbenos al WhatsApp</p>
            <p>Te atendemos rápido</p>
            <a href="https://wa.me/+59165829926" target="_blank" rel="noopener noreferrer" className="whatsapp-btn">
              Chatear Ahora
            </a>
          </div>
        </div>

        <div className="how-it-works">
          <h3>¿Cómo funciona?</h3>
          <div className="steps">
            <div className="step">
              <span className="step-number">1</span>
              <p>Elige lo que necesitas</p>
            </div>
            <div className="step">
              <span className="step-number">2</span>
              <p>Reserva por WhatsApp</p>
            </div>
            <div className="step">
              <span className="step-number">3</span>
              <p>Recoge en 5 minutos</p>
            </div>
            <div className="step">
              <span className="step-number">4</span>
              <p>¡Entra a tu clase!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo">
            <span className="logo-icon">
              <Bell size={20} />
            </span>
            <span className="logo-text">Casi lo olvido</span>
          </div>
          <p className="footer-tagline">Tu salvación antes de clases - Alquiler express para estudiantes UPDS</p>
          
          <div className="footer-info">
            <div className="footer-contact">
              <p><strong>WhatsApp:</strong> +591 65829926</p>
              <p><strong>Ubicación:</strong> Campus UPDS Tarija</p>
            </div>
            <div className="footer-hours">
              <p><strong>Lun - Vie:</strong> 7:00 AM - 10:00 PM</p>
              <p><strong>Sábados:</strong> 8:00 AM - 12:00 PM</p>
            </div>
          </div>
          
          <p className="copyright">© 2026 Casi lo olvido. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
