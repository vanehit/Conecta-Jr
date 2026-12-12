import { ProgressBar } from "react-bootstrap";
import PropTypes from "prop-types";

function LabProgress({ current, total, label = "Desafíos completados" }) {
  const safeTotal = total > 0 ? total : 0;
  const percentage = safeTotal > 0 ? Math.round((current / safeTotal) * 100) : 0;

  return (
    <div className="lab-progress" aria-label={`${label}: ${current} de ${safeTotal}`}>
      <div className="d-flex justify-content-between align-items-center mb-2">
        <span className="fw-semibold">
          {label}: {current} de {safeTotal}
        </span>
        <span className="text-muted small">HTML — Nivel 1</span>
      </div>
      <ProgressBar now={percentage} />
    </div>
  );
}

export default LabProgress;

LabProgress.propTypes = {
  current: PropTypes.number.isRequired,
  total: PropTypes.number.isRequired,
  label: PropTypes.string,
};