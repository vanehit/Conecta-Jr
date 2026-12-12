import { useState } from "react";
import { Container, Row, Col, Form, Button, Alert, Spinner } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import "../../Styles/styles.scss";

function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    password: "",
  });
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState(null);
  const [exito, setExito] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEnviando(true);
    setError(null);
    setExito(null);

    try {
      const response = await fetch("https://conectajr-backend.onrender.com/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "No se pudo crear la cuenta.");
      }

      if (data.token) {
        localStorage.setItem("token", data.token);
      }

      setExito("¡Cuenta creada! Ya podés guardar tu progreso y acceder a los recursos.");
      setFormData({ nombre: "", email: "", password: "" });

      setTimeout(() => {
        navigate("/lab");
      }, 1200);
    } catch (err) {
      setError(err.message || "Ocurrió un error al registrarte.");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <main className="signup-seccion py-5">
      <Container>
        <Row className="justify-content-center align-items-center g-4">
          {/* Columna izquierda: propuesta de valor + cafecito */}
          <Col md={6} className="p-4">
            <div className="signup-info">
              <h2 className="fw-bold mb-3">¿Te sumás a CONECTA JR?</h2>
              <p className="text-muted fs-5 mb-4">
                Creá tu cuenta gratis, guardá tu progreso y logros en{" "}
                <strong>CONECTA LAB</strong> y accedé a mi lista curada de libros
                de estudio, enlaces oficiales y apuntes para React y lógica. 🚀
              </p>

              <div className="mt-4 p-3 bg-light rounded text-center border">
                <p className="mb-2 small text-muted">
                  ¿Te gusta lo que construyo? Un pequeño aporte me ayuda
                  muchísimo a seguir creando contenido para la comunidad.
                </p>
                <a
                  href="https://paypal.me/vanesapaolasoria"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-warning btn-sm fw-bold"
                >
                  Invitar un cafecito (o lo que puedas) ☕
                </a>
              </div>
            </div>
          </Col>

          {/* Columna derecha: formulario */}
          <Col md={6}>
            <div className="contact-card rounded-4 shadow-lg p-4">
              <h2 className="text-center mb-4 fw-bold">Crear Cuenta</h2>

              {exito && <Alert variant="success">{exito}</Alert>}
              {error && <Alert variant="danger">{error}</Alert>}

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Nombre</Form.Label>
                  <Form.Control
                    type="text"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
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
                    value={formData.password}
                    onChange={handleChange}
                    minLength={6}
                    required
                  />
                </Form.Group>

                <Button type="submit" className="btn-conecta w-100" disabled={enviando}>
                  {enviando ? <Spinner animation="border" size="sm" /> : "Registrarse"}
                </Button>
              </Form>

              <p className="text-center mt-3 mb-0 small">
                ¿Ya tenés cuenta?{" "}
                <Link to="/login" className="fw-bold">
                  Iniciá sesión
                </Link>
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </main>
  );
}

export default Signup;