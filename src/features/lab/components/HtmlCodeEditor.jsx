import Editor from "@monaco-editor/react";
import PropTypes from "prop-types";

function HtmlCodeEditor({ value, onChange, height = "260px", readOnly = false }) {
  return (
    <section className="lab-editor" aria-labelledby="editor-title">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <p className="lab-panel-label mb-1">TU CÓDIGO</p>
          <h2 id="editor-title" className="h4 mb-0">Editor HTML</h2>
        </div>
        <span className="badge text-bg-light border">HTML</span>
      </div>
      <div className="lab-editor-surface">
        <Editor
          height={height}
          language="html"
          value={value}
          onChange={(nextValue) => onChange(nextValue ?? "")}
          theme="vs-dark"
          loading={
            <div
              className="d-flex align-items-center justify-content-center text-light small p-3"
              style={{ minHeight: height }}
            >
              Cargando editor HTML...
            </div>
          }
          options={{
            readOnly,
            minimap: { enabled: false },
            fontSize: 16,
            lineNumbersMinChars: 3,
            wordWrap: "on",
            padding: { top: 16, bottom: 16 },
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 2,
          }}
        />
      </div>
    </section>
  );
}

export default HtmlCodeEditor;

HtmlCodeEditor.propTypes = {
  onChange: PropTypes.func.isRequired,
  value: PropTypes.string.isRequired,
  height: PropTypes.string,
  readOnly: PropTypes.bool,
};