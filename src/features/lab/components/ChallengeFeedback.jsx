import { Link } from "react-router-dom";
import PropTypes from "prop-types";

function ChallengeFeedback({
  feedback,
  showHint = false,
  hintStep = 0,
  onShowHint,
  hints = [],
  nextPath = "/lab",
  isFinalProject = false,
  onDownloadHtml,
  downloadSuccess = false,
  upgradePath = "/lab",
}) {
  if (!feedback) return null;

  const isSuccess = feedback.status === "success";
  const isLocked = feedback.status === "locked";

  const visibleHints =
    hintStep > 0
      ? hints.slice(0, hintStep)
      : showHint && hints.length > 0
        ? [hints[0]]
        : [];

  const hasMoreHints = hints.length > visibleHints.length;
  const canClickHint = typeof onShowHint === "function" && hasMoreHints;

  return (
    <section
      className={`lab-feedback lab-feedback--${feedback.status} rounded-3 p-3 p-md-4 mt-3`}
      aria-live="polite"
    >
      {feedback.title && <h2 className="h5 mb-2">{feedback.title}</h2>}
      <p className="mb-0">{feedback.message}</p>

      {isSuccess && (
        <div className="d-flex flex-wrap align-items-center gap-2 mt-3">
          {isFinalProject && typeof onDownloadHtml === "function" && (
            <button
              type="button"
              className="btn btn-success"
              onClick={onDownloadHtml}
            >
              Descargar index.html
            </button>
          )}

          <Link
            to={nextPath}
            className={`btn ${isFinalProject ? "btn-outline-success" : "btn-success"}`}
          >
            {isFinalProject ? "Volver al módulo →" : "Siguiente desafío →"}
          </Link>

          {downloadSuccess && (
            <span className="small text-success fw-semibold">
              Archivo descargado.
            </span>
          )}
        </div>
      )}

      {isLocked && (
        <div className="d-flex flex-wrap align-items-center gap-2 mt-3">
          <Link to={upgradePath} className="btn btn-success">
            Desbloquear mini curso HTML
          </Link>
          <Link to="/lab" className="btn btn-outline-secondary">
            Ver unidades gratuitas
          </Link>
        </div>
      )}

      {!isSuccess && !isLocked && (
        <>
          {hints.length > 0 && typeof onShowHint === "function" && (
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm mt-3"
              onClick={onShowHint}
              disabled={!canClickHint}
            >
              💡{" "}
              {visibleHints.length === 0
                ? "Ver pista"
                : hasMoreHints
                  ? "Siguiente pista"
                  : "Sin más pistas"}
            </button>
          )}

          {visibleHints.length > 0 && (
            <ul className="lab-hint mb-0 mt-3 ps-3">
              {visibleHints.map((hint, idx) => (
                <li key={`${idx}-${hint.slice(0, 16)}`}>{hint}</li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  );
}

export default ChallengeFeedback;

ChallengeFeedback.propTypes = {
  feedback: PropTypes.shape({
    message: PropTypes.string.isRequired,
    status: PropTypes.oneOf(["success", "error", "locked"]).isRequired,
    title: PropTypes.string,
  }),
  hints: PropTypes.arrayOf(PropTypes.string),
  hintStep: PropTypes.number,
  onShowHint: PropTypes.func,
  showHint: PropTypes.bool,
  nextPath: PropTypes.string,
  isFinalProject: PropTypes.bool,
  onDownloadHtml: PropTypes.func,
  downloadSuccess: PropTypes.bool,
  upgradePath: PropTypes.string,
};