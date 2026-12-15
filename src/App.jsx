import './App.css'

const WHATSAPP = "https://wa.me/529993535472?text=Hola%20IMPERTHERM%2C%20vi%20su%20p%C3%A1gina%20y%20me%20gustar%C3%ADa%20m%C3%A1s%20informaci%C3%B3n."
const MAPS = "https://www.google.com/maps/place/IMPERTHERM/data=!4m7!3m6!1s0x8f5671de7c48728f:0x97dbd1620a46e865!8m2!3d20.8935134!4d-89.6208646"
const CALL = "tel:+529993535472"
const BRAND = "IMPERTHERM"
const CITY = "M\u00e9rida"
const PHONE = "999 353 5472"
const INITIALS = "IM"
const HEADLINE = "Techos secos. Sin filtraciones."
const LEDE = "Impermeabilizaci\u00f3n y protecci\u00f3n de techos en M\u00e9rida y alrededores."
const SERVICES = [
  { title: "Impermeabilizado", blurb: "Servicio profesional en Mérida." },
  { title: "Techos", blurb: "Servicio profesional en Mérida." },
  { title: "Mantenimiento", blurb: "Servicio profesional en Mérida." },
  { title: "Presupuesto", blurb: "Servicio profesional en Mérida." }
]

export default function App() {
  return (
    <div className="page">
      <div className="atmosphere" aria-hidden="true" />
      <header className="top">
        <a className="brand" href="#inicio">
          <span className="mark">{INITIALS}</span>
          <span>{BRAND}</span>
        </a>
        <a className="btn btn-accent" href={WHATSAPP} target="_blank" rel="noreferrer">
          WhatsApp
        </a>
      </header>
      <main>
        <section className="hero" id="inicio">
          <p className="brand-hero">{BRAND}</p>
          <h1 className="headline">{HEADLINE}</h1>
          <p className="lede">{LEDE}</p>
          <div className="cta-row">
            <a className="btn btn-accent" href={WHATSAPP} target="_blank" rel="noreferrer">
              Escribir por WhatsApp
            </a>
            <a className="btn btn-ghost" href={CALL}>
              Llamar {PHONE}
            </a>
            <a className="btn btn-ghost" href={MAPS} target="_blank" rel="noreferrer">
              Ver en Maps
            </a>
          </div>
        </section>
        <section className="services" id="servicios">
          <h2>Servicios</h2>
          <div className="grid">
            {SERVICES.map((s) => (
              <article className="card-ish" key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.blurb}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="contact" id="contacto">
          <h2>Contacto</h2>
          <p>
            {BRAND} · {CITY}. Respuesta por llamada o WhatsApp al {PHONE}.
          </p>
          <div className="cta-row" style={{ marginTop: '1.25rem' }}>
            <a className="btn btn-accent" href={WHATSAPP} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            <a className="btn btn-ghost" href={CALL}>
              Llamar
            </a>
          </div>
        </section>
      </main>
      <footer className="foot">
        <div>
          <strong style={{ color: 'var(--fg)' }}>{BRAND}</strong>
          <div>{CITY}</div>
        </div>
        <div>{PHONE}</div>
      </footer>
    </div>
  )
}
