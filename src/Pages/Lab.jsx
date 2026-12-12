import { useMemo } from "react";
import { Link } from "react-router-dom";
import LabProgress from "../features/lab/components/LabProgress";
import { htmlChallenges, htmlFirstStepsModule } from "../features/lab/data/htmlChallenges";
import { getProgress } from "../features/lab/utils/progressStorage";

function Lab() {
  const progress = useMemo(getProgress, []);
  const completed = progress.completed.length;
  const nextChallenge = htmlChallenges.find((item) => !progress.completed.includes(item.slug)) || htmlChallenges.at(-1);
  return (
    <div className="container lab-page py-5"><div className="lab-intro mx-auto">
      <p className="lab-eyebrow mb-2">CONECTA LAB</p><h1 className="fw-bold mb-3">{htmlFirstStepsModule.title}</h1><p className="lead text-muted">{htmlFirstStepsModule.description}</p>
      <LabProgress current={completed} total={htmlChallenges.length} label="Desafíos completados" />
      <section className="lab-concept-card mt-4"><h2 className="h3">¿Qué es HTML?</h2><p>HTML estructura y da significado al contenido de una página. Aprendé leyendo, escribiendo, probando y corrigiendo.</p><div className="lab-code-example">&lt;h1&gt;<strong>Hola Mundo</strong>&lt;/h1&gt;</div><p className="mb-0 mt-3 text-muted">&lt;h1&gt; abre el elemento, el texto es su contenido y &lt;/h1&gt; lo cierra.</p></section>
      <div className="d-flex justify-content-between align-items-center mt-5 mb-3"><h2 className="h3 mb-0">Recorrido HTML</h2><Link className="btn btn-success" to={`/lab/desafio/${nextChallenge.slug}`}>Continuar aprendiendo</Link></div>
      <div className="row g-3">{htmlChallenges.map((item, index) => { const complete = progress.completed.includes(item.slug); return <div className="col-md-6" key={item.slug}><article className="lab-challenge-card h-100"><div><p className="lab-panel-label mb-1">UNIDAD {index + 1} · {complete ? "COMPLETADA" : "PENDIENTE"}</p><h3 className="h5">{item.title}</h3><p className="mb-0 text-muted">{item.unit}</p></div><Link to={`/lab/desafio/${item.slug}`} className="btn btn-outline-success">{complete ? "Reintentar" : "Empezar"}</Link></article></div>; })}</div>
      <section className="lab-upcoming mt-5"><h2 className="h4">Próximos recorridos</h2><p className="mb-0">CSS y JavaScript estarán disponibles cuando sus desafíos y evaluaciones estén completos.</p></section>
    </div></div>
  );
}
export default Lab;
