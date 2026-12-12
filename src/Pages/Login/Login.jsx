import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Container, Row, Col, Form, Alert, Spinner } from "react-bootstrap";
import { GoogleLogin } from "@react-oauth/google";
import { useAuth } from "../../context/AuthContext.jsx";
import "../../Styles/styles.scss";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "https://conectajr-backend.onrender.com";

function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState(null);

  const navigate = useNavigate();
  const { login } = useAuth();

  const getInterviewAppUrl = () => {
    return import.meta.env.VITE_INTERVIEW_APP_URL || "http://localhost:5174";
  };

  const redirectAfterLogin = () => {
    const pendingPracticeStack = localStorage.getItem("pendingPracticeStack");
    const pendingPracticeSource =
      localStorage.getItem("pendingPracticeSource") || "roadmap";

    if (pendingPracticeStack) {
      const url = new URL(getInterviewAppUrl());
      url.searchParams.set("stack", pendingPracticeStack);
      url.searchParams.set("source", pendingPracticeSource);

      localStorage.removeItem("pendingPracticeStack");
      localStorage.removeItem("pendingPracticeSource");

      window.location.href = url.toString();
      return;
    }

    navigate("/");
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEnviando(true);
    setError(null);

    try {
      const res = await fetch(`${API_BASE_URL}/api/users/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(
          res.status >= 500
            ? "Error del servidor al iniciar sesión. Intentá de nuevo."
            : data.message || "Email o contraseña incorrectos.",
        );
      }

      login({ token: data.token, userId: data.userId, userName: data.nombre });
      redirectAfterLogin();
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "No se pudo conectar con el servidor."
          : err.message || "Email o contraseña incorrectos.",
      );
    } finally {
      setEnviando(false);
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      setError(null);

      if (!credentialResponse?.credential) {
        throw new Error("No se recibió la credencial de Google.");
      }

      const res = await fetch(`${API_BASE_URL}/api/users/google-login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          credential: credentialResponse.credential,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.message || "No se pudo iniciar sesión con Google.");
      }

      login({ token: data.token, userId: data.userId, userName: data.nombre });
      redirectAfterLogin();
    } catch (err) {
      setError(err.message || "No se pudo iniciar sesión con Google.");
    }
  };

  return (
    <main className="contacto-seccion">
      <Container className="contacto-container py-5">
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <Link to="/" className="back-home mb-3 d-inline-block">
              ← Volver al inicio
            </Link>

            <div className="contact-card p-4 rounded-4 shadow-lg">
              <h2 className="text-center mb-3 fw-bold">Iniciar Sesión</h2>
              <p className="text-center text-muted mb-4">
                Accedé para seguir el proceso y participar del espacio CONECTA
                JR.
              </p>

              {error && (
                <Alert variant="danger" className="fade-in">
                  {error}
                </Alert>
              )}

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    placeholder="Tu correo electrónico"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Contraseña</Form.Label>
                  <Form.Control
                    type="password"
                    name="password"
                    placeholder="Tu contraseña"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <button
                  type="submit"
                  className="btn-conecta w-100"
                  disabled={enviando}
                >
                  {enviando ? (
                    <>
                      <Spinner animation="border" size="sm" /> Iniciando...
                    </>
                  ) : (
                    "Iniciar sesión"
                  )}
                </button>

                <div className="text-center my-4 text-muted small">
                  ───── o continuar con ─────
                </div>

                <div className="d-flex justify-content-center mb-3">
                  <GoogleLogin
                    onSuccess={handleGoogleSuccess}
                    onError={() =>
                      setError("Error al iniciar sesión con Google")
                    }
                  />
                </div>

                <p className="text-center mt-3">
                  ¿No tenés cuenta?{" "}
                  <Link
                    to="/signup"
                    className="text-primary fw-bold text-decoration-underline"
                  >
                    Registrate
                  </Link>{" "}
                  y accedé a contenido exclusivo del blog.
                </p>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </main>
  );
}

export default Login;