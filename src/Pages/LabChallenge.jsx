import { useEffect, useMemo, useRef, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import ChallengeFeedback from "../features/lab/components/ChallengeFeedback";
import HtmlCodeEditor from "../features/lab/components/HtmlCodeEditor";
import LabProgress from "../features/lab/components/LabProgress";
import PreviewPanel from "../features/lab/components/PreviewPanel";
import {
  buildDownloadableHtml,
  getHtmlChallenge,
  htmlChallenges,
  validateChallenge,
} from "../features/lab/data/htmlChallenges";
import { getProgress, saveProgress } from "../features/lab/utils/progressStorage";

function LabChallenge() {
  const { slug } = useParams();
  const challenge = getHtmlChallenge(slug);
  const index = htmlChallenges.findIndex((item) => item.slug === slug);

  const initial = useMemo(() => getProgress(), [slug]);
  const [code, setCode] = useState(initial.drafts[slug] ?? challenge?.starterCode ?? "");
  const [previewCode, setPreviewCode] = useState(code);
  const [feedback, setFeedback] = useState(null);
  const [hintStep, setHintStep] = useState(0);
  const [progress, setProgress] = useState(initial);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const isHydratingRef = useRef(true);
  const downloadTimerRef = useRef(null);

  useEffect(() => {
    if (!challenge) return;
    isHydratingRef.current = true;
    const stored = getProgress();
    const restoredCode = stored.drafts[slug] ?? challenge.starterCode;
    setProgress(stored);
    setCode(restoredCode);
    setPreviewCode(restoredCode);
    setFeedback(null);
    setHintStep(0);
    setDownloadSuccess(false);
    queueMicrotask(() => {
      isHydratingRef.current = false;
    });
  }, [challenge, slug]);

  useEffect(() => {
    if (!challenge || isHydratingRef.current) return;
    setProgress((current) => {
      const next = {
        ...current,
        drafts: { ...current.drafts, [slug]: code },
        lastActivity: { slug, updatedAt: new Date().toISOString() },
      };
      saveProgress(next);
      return next;
    });
  }, [challenge, code, slug]);

  useEffect(() => {
    return () => {
      if (downloadTimerRef.current) {
        clearTimeout(downloadTimerRef.current);
      }
    };
  }, []);

  if (!challenge) return <Navigate to="/lab" replace />;

  const hints = Array.isArray(challenge.hints) ? challenge.hints : [];
  const conceptsText = Array.isArray(challenge.concepts)
    ? challenge.concepts.join(" · ")
    : challenge.concepts;
  const isFinalProject = challenge.slug === "mini-proyecto-web-basica";
  const isCompleted = progress.completed.includes(slug);
  const previous = htmlChallenges[index - 1];
  const next = htmlChallenges[index + 1];

  const run = () => {
    setPreviewCode(code);
    setFeedback(null);
    setDownloadSuccess(false);
  };

  const validate = () => {
    setPreviewCode(code);
    const outcome = validateChallenge(code, challenge);
    setFeedback(outcome);
    setHintStep(0);

    if (outcome.status === "success") {
      setProgress((current) => {
        const nextProgress = {
          ...current,
          completed: [...new Set([...current.completed, slug])],
          drafts: { ...current.drafts, [slug]: code },
          lastActivity: { slug, updatedAt: new Date().toISOString() },
        };
        saveProgress(nextProgress);
        return nextProgress;
      });
    }
  };

  const reset = () => {
    const fresh = challenge.starterCode;
    setCode(fresh);
    setPreviewCode(fresh);
    setFeedback(null);
    setHintStep(0);
    setDownloadSuccess(false);
  };

  const loadSolution = () => {
    if (!challenge.solutionCode) return;
    setCode(challenge.solutionCode);
    setPreviewCode(challenge.solutionCode);
    setFeedback(null);
    setHintStep(0);
    setDownloadSuccess(false);
  };

  const handleNextHint = () => {
    setHintStep((prev) => Math.min(prev + 1, hints.length));
  };

  const handleDownloadHtml = () => {
    try {
      const fullHtml = buildDownloadableHtml(code);
      const blob = new Blob([fullHtml], { type: "text/html;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "index.html";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setDownloadSuccess(true);
      if (downloadTimerRef.current) clearTimeout(downloadTimerRef.current);
      downloadTimerRef.current = setTimeout(() => setDownloadSuccess(false), 4000);
    } catch {
      setFeedback({
        status: "error",
        message: "No se pudo descargar index.html automáticamente. Copiá el código manualmente.",
      });
    }
  };

  return (
    <div className="container lab-page py-5">
      <div className="lab-challenge-page mx-auto">
        <Link to="/lab" className="back-home position-static mb-4 d-inline-block">
          ← Volver al módulo
        </Link>

        <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
          <p className="lab-eyebrow mb-0">
            HTML · {challenge.unit}
            {isFinalProject ? " · PROYECTO FINAL" : ""}
          </p>
          {isCompleted && (
            <span className="badge rounded-pill text-bg-success">Completado</span>
          )}
        </div>

        <h1 className="fw-bold mb-2">
          Desafío {String(index + 1).padStart(2, "0")} — {challenge.title}
        </h1>

        <LabProgress
          current={progress.completed.length}
          total={htmlChallenges.length}
          label="Desafíos completados"
        />

        <div className="row g-4 my-4">
          <div className="col-lg-6">
            <section className="lab-panel h-100">
              <p className="lab-panel-label">CONSIGNA · {challenge.difficulty || "Práctica"}</p>
              <h2 className="h4">Objetivo</h2>
              <p>{challenge.objective}</p>
              <p className="fw-semibold">{challenge.instruction}</p>
              {conceptsText && (
                <p className="small text-muted mb-2">Practicás: {conceptsText}</p>
              )}
              {challenge.example && (
                <pre className="small bg-light border rounded-3 p-2 mb-0 overflow-auto">
                  <code>{challenge.example}</code>
                </pre>
              )}
            </section>
          </div>
          <div className="col-lg-6">
            <PreviewPanel code={previewCode} />
          </div>
        </div>

        <HtmlCodeEditor
          value={code}
          onChange={setCode}
          height={isFinalProject ? "360px" : "260px"}
        />

        <div className="d-flex flex-wrap gap-2 mt-4">
          <button className="btn btn-success" type="button" onClick={run}>
            ▶ Ejecutar
          </button>
          <button className="btn btn-outline-success" type="button" onClick={validate}>
            Validar desafío
          </button>
          <button className="btn btn-outline-secondary" type="button" onClick={reset}>
            Reiniciar
          </button>
          {challenge.solutionCode && (
            <button className="btn btn-outline-dark" type="button" onClick={loadSolution}>
              Cargar solución
            </button>
          )}
        </div>

        <ChallengeFeedback
          feedback={feedback}
          showHint={hintStep > 0}
          hintStep={hintStep}
          onShowHint={handleNextHint}
          hints={hints}
          nextPath={next ? `/lab/desafio/${next.slug}` : "/lab"}
          isFinalProject={isFinalProject}
          onDownloadHtml={handleDownloadHtml}
          downloadSuccess={downloadSuccess}
        />

        <nav className="d-flex justify-content-between mt-4">
          {previous ? (
            <Link to={`/lab/desafio/${previous.slug}`} className="btn btn-link">
              ← Anterior
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link to={`/lab/desafio/${next.slug}`} className="btn btn-link">
              Siguiente →
            </Link>
          ) : (
            <Link to="/lab" className="btn btn-link">
              Volver al módulo
            </Link>
          )}
        </nav>
      </div>
    </div>
  );
}

export default LabChallenge;