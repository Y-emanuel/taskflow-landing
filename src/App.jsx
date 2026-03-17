import { motion } from 'framer-motion';
import { FiCheck, FiZap, FiShield, FiMail, FiGithub, FiLinkedin } from 'react-icons/fi';
import './App.css';

function App() {
  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <motion.nav 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="nav"
        >
          <div className="logo">TaskFlow</div>
          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#pricing">Precios</a>
            <a href="#contact">Contacto</a>
          </div>
        </motion.nav>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="hero-content"
        >
          <h1>Optimizá tu Flujo de Trabajo</h1>
          <p>Gestioná proyectos, equipos y tareas en una sola plataforma intuitiva y poderosa.</p>
          <div className="hero-buttons">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
            >
              Comenzar Gratis
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-secondary"
            >
              Ver Demo
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          ¿Por qué TaskFlow?
        </motion.h2>
        <div className="features-grid">
          {[
            { icon: FiZap, title: 'Rápido', desc: 'Carga instantánea y rendimiento optimizado' },
            { icon: FiShield, title: 'Seguro', desc: 'Encriptación de extremo a extremo' },
            { icon: FiCheck, title: 'Confiable', desc: '99.9% de uptime garantizado' },
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="feature-card"
            >
              <feature.icon className="feature-icon" />
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="pricing">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Planes Simples
        </motion.h2>
        <div className="pricing-grid">
          {[
            { name: 'Básico', price: '$0', features: ['1 usuario', '5 proyectos', 'Soporte básico'] },
            { name: 'Pro', price: '$29', features: ['Usuarios ilimitados', 'Proyectos ilimitados', 'Soporte 24/7'], popular: true },
          ].map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`pricing-card ${plan.popular ? 'popular' : ''}`}
            >
              {plan.popular && <span className="popular-badge">Más Popular</span>}
              <h3>{plan.name}</h3>
              <div className="price">{plan.price}</div>
              <ul>
                {plan.features.map((f, i) => (
                  <li key={i}><FiCheck /> {f}</li>
                ))}
              </ul>
              <button className="btn-primary">Elegir Plan</button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="contact-content"
        >
          <h2>¿Listo para empezar?</h2>
          <p>Unite a miles de equipos que ya usan TaskFlow</p>
          <div className="social-links">
            <a href="https://github.com/tu-usuario" target="_blank" rel="noopener noreferrer">
              <FiGithub />
            </a>
            <a href="https://linkedin.com/in/tu-usuario" target="_blank" rel="noopener noreferrer">
              <FiLinkedin />
            </a>
            <a href="mailto:emanuelybalo.contacto@gmail.com">
              <FiMail />
            </a>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 TaskFlow. Desarrollado por Brian Emanuel Ybalo</p>
      </footer>
    </div>
  );
}

export default App;