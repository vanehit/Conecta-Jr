import PropTypes from "prop-types";

function PreviewPanel({ code }) {
  return (
    <section className="lab-panel h-100" aria-labelledby="preview-title">
      <p className="lab-panel-label">PREVIEW</p>
      <h2 id="preview-title" className="h4 mb-3">Tu resultado</h2>
      <div className="lab-preview-frame">
        <iframe
          title="Vista previa del código HTML"
          sandbox=""
          srcDoc={code}
        />
      </div>
    </section>
  );
}

export default PreviewPanel;

PreviewPanel.propTypes = {
  code: PropTypes.string.isRequired,
};
