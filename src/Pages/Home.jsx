import HeroBanner from "../components/HeroBanner/HeroBanner";
import { Link } from "react-router-dom";
import "../Styles/styles.scss";
import BlogCarousel from "../components/CarouselBlog/BlogCarousel";

function Home() {
  return (
    <>
      {/* HERO */}
      <HeroBanner />

      {/* CONTENIDO DESTACADO */}
      <BlogCarousel />

      {/* PARA QUIÉN ES */}
      <section className="container py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold mb-3">¿Para quién es Conecta JR?</h2>
          <p className="text-muted fs-5">
            Un espacio común pensado para quienes están dando sus primeros pasos
            en desarrollo y buscan claridad, repaso y acompañamiento real.
          </p>
        </div>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="persona-card h-100 p-4 rounded-4 shadow-sm">
              <p>
                Estás aprendiendo desarrollo web y necesitás un lugar ordenado
                donde repasar las bases y saber qué camino seguir.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="persona-card h-100 p-4 rounded-4 shadow-sm">
              <p>
                Ya viste HTML, CSS, JavaScript o React, pero te cuesta llevarlo
                a proyectos reales o armar tu perfil profesional.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="persona-card h-100 p-4 rounded-4 shadow-sm">
              <p>
                Buscás una comunidad cercana donde consultar dudas, compartir el
                proceso real y crecer sin compararte con seniors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* QUIÉN SOY / POR QUÉ EXISTE */}
      <section className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-8 text-center">
            <h3 className="fw-bold mb-3">¿Por qué existe Conecta JR?</h3>
            <p className="text-muted fs-5">
              Soy Vanesa, desarrolladora web fullstack, y vengo del diseño. Pasé
              por esa etapa de cursos sueltos, confusión y la sensación de “no
              estar lista”. Conecta JR nace como ese espacio común que me
              hubiera gustado tener: un lugar para ordenar el camino, tener
              recursos claros para repasar y acompañarnos mientras construimos
              proyectos reales, sin humo.
            </p>
          </div>
        </div>
      </section>

      {/* CTA PRINCIPAL */}
      <section className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-6 col-md-8">
            <div className="contact-card p-4 rounded-4 shadow-lg text-center">
              <h3 className="card-title mb-3">Sumate a la comunidad</h3>

              <p className="text-muted mb-4">
                Un espacio para aprender, repasar, equivocarnos y crecer juntos
                en el mundo tech, paso a paso.
              </p>

              <Link to="/signup" className="btn-conecta w-100">
                Sumarme a la comunidad
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;