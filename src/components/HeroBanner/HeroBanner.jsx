import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import "../../Styles/styles.scss";

const HeroBanner = () => {
  return (
    <motion.section
      className="hero-banner"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="hero-content">
        {/* LOGO IZQUIERDA */}
        <motion.div
          className="hero-logo"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <img
            src="/images/logo-Conecta-jr-icono.png"
            alt="Logo Conecta JR"
          />
        </motion.div>

        {/* TEXTO DERECHA */}
        <div className="hero-text">
          <div className="hero-text-inner">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Tu espacio para aprender y repasar código
            </motion.h1>

            <p className="hero-subtitle">
              De HTML, CSS y JavaScript a React y MERN, a tu ritmo y en
              comunidad.
            </p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Un lugar común creado para que tengas recursos claros a mano,
              puedas repasar conceptos clave y bajar lo aprendido a proyectos
              reales.
            </motion.p>

            <p className="hero-practice-copy">
              Acá no venís solo a mirar tutoriales.{" "}
              <strong>
                Escribís, repasás, te equivocás, entendés y volvés a intentarlo
                acompañado/a.
              </strong>
            </p>

            <motion.div
              className="hero-cta"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <Link to="/lab" className="primary">
                🧪 Entrar a CONECTA LAB
              </Link>
              <Link to="/roadmap" className="secondary">
                Ver roadmap
              </Link>
            </motion.div>

            <p className="hero-note">
              Un punto de encuentro para estudiar, consultar recursos y
              practicar desarrollo web.
            </p>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default HeroBanner;