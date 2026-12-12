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
              Aprendé a programar haciendo
            </motion.h1>

            <p className="hero-subtitle">
              De HTML, CSS y JavaScript a React y MERN.
            </p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              En CONECTA JR aprendés las bases del desarrollo web, practicás con
              desafíos y construís proyectos paso a paso.
            </motion.p>

            <p className="hero-practice-copy">
              No se trata solo de mirar tutoriales o memorizar código.{" "}
              <strong>
                Escribís, probás, te equivocás, entendés y volvés a intentarlo.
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
              CONECTA JR es un espacio para aprender desarrollo web de forma
              práctica.
            </p>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default HeroBanner;