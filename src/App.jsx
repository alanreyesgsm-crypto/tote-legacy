import "./App.css";
import logo from "./assets/logo.png";
import heroImage from "./assets/hero.png";
import producto1 from "./assets/producto1.jpeg";
import producto2 from "./assets/producto2.jpeg";
import producto3 from "./assets/producto3.jpeg";
import beneficios from "./assets/beneficios.jpeg";

function App() {
  const whatsapp = "https://wa.me/525547875517";
  const instagram = "https://www.instagram.com/tote_legacy_26";

  const productos = [
    {
      nombre: "Tote Natural",
      precio: "$349 MXN",
      descripcion: "Bolsa ecológica color natural, amplia y perfecta para el día a día.",
      imagen: producto1,
    },
    {
      nombre: "Tote Urban",
      precio: "$399 MXN",
      descripcion: "Diseño minimalista, cómodo y resistente para escuela, trabajo o compras.",
      imagen: producto2,
    },
    {
      nombre: "Tote Legacy Pack",
      precio: "$499 MXN",
      descripcion: "Colección versátil con estilo ecológico y mensajes conscientes.",
      imagen: producto3,
    },
  ];

  return (
    <div className="page">
      <header className="navbar">
        <a href="#inicio" className="brand">
          <img src={logo} alt="Tote Legacy" />
          <span>Tote Legacy</span>
        </a>

        <nav>
          <a href="#inicio">Inicio</a>
          <a href="#nosotros">Nosotros</a>
          <a href="#catalogo">Catálogo</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <section
        className="hero"
        id="inicio"
        style={{
          backgroundImage: `linear-gradient(rgba(58,36,24,.60), rgba(58,36,24,.72)), url(${heroImage})`,
        }}
      >
        <div className="hero-card">
          <img src={logo} alt="Tote Legacy" className="hero-logo" />
          <p className="tag">Bolsas ecológicas · Diseño moderno · Estilo consciente</p>
          <h1>Crafting Your Style</h1>
          <p className="hero-text">
            Bolsas tipo tote elaboradas con materiales reciclables, ideales para
            el día a día, la escuela, el trabajo o tus compras.
          </p>

          <div className="actions">
            <a href="#catalogo" className="btn primary">Ver catálogo</a>
            <a href={whatsapp} target="_blank" rel="noreferrer" className="btn light">
              Comprar por WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="section about" id="nosotros">
        <span className="section-label">Nuestra esencia</span>
        <h2>Moda práctica, ecológica y con propósito</h2>
        <p>
          Tote Legacy nace para ofrecer bolsas reutilizables con diseños únicos,
          resistentes y versátiles. Nuestra propuesta combina estilo, comodidad
          y compromiso ambiental para reducir el uso de plástico y promover una
          forma de consumo más responsable.
        </p>
      </section>

      <section className="promo">
        <div className="promo-text">
          <span className="section-label">Beneficios</span>
          <h2>Espaciosas, prácticas y versátiles</h2>
          <p>
            Ideales para cargar libros, laptop, cuadernos, compras o artículos
            personales. Son fáciles de llevar, ligeras y reutilizables.
          </p>
        </div>
        <img src={beneficios} alt="Beneficios de Tote Legacy" />
      </section>

      <section className="benefits">
        <div className="benefit">
          <span>♻️</span>
          <h3>Material reciclable</h3>
          <p>Reducen residuos y ayudan a disminuir el uso de plástico.</p>
        </div>

        <div className="benefit">
          <span>👜</span>
          <h3>Diseño funcional</h3>
          <p>Amplias, cómodas y resistentes para diferentes actividades.</p>
        </div>

        <div className="benefit">
          <span>🌿</span>
          <h3>Estilo consciente</h3>
          <p>Una opción moderna que combina moda y cuidado ambiental.</p>
        </div>
      </section>

      <section className="section catalogo" id="catalogo">
        <span className="section-label">Colección</span>
        <h2>Nuestros modelos</h2>

        <div className="products">
          {productos.map((producto, index) => (
            <article className="product-card" key={index}>
              <img src={producto.imagen} alt={producto.nombre} />
              <div className="product-info">
                <h3>{producto.nombre}</h3>
                <p>{producto.descripcion}</p>
                <strong>{producto.precio}</strong>
                <a href={whatsapp} target="_blank" rel="noreferrer">
                  Solicitar información
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="cta" id="contacto">
        <h2>¿Quieres una Tote Legacy?</h2>
        <p>
          Escríbenos por WhatsApp o visita nuestro Instagram para conocer
          colores, modelos disponibles y formas de entrega.
        </p>

        <div className="actions">
          <a href={whatsapp} target="_blank" rel="noreferrer" className="btn primary">
            WhatsApp
          </a>
          <a href={instagram} target="_blank" rel="noreferrer" className="btn dark">
            Instagram
          </a>
        </div>
      </section>

      <footer>
        <img src={logo} alt="Tote Legacy" />
        <p>© 2026 Tote Legacy · Crafting Your Style</p>
        <p>WhatsApp: +52 55 4787 5517 · Instagram: @tote_legacy_26</p>
      </footer>

      <a className="whatsapp-float" href={whatsapp} target="_blank" rel="noreferrer">
        💬
      </a>
    </div>
  );
}

export default App;