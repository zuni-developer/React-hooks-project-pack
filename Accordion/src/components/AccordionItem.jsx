export default function AccordionItem({ question, answer, isOpen, onToggle }) {
  return (
    <div className={`accordion-item ${isOpen ? "open" : ""}`}>
      <button className="accordion-header" onClick={onToggle}>
        <span>{question}</span>
        <span className="icon">{isOpen ? "−" : "+"}</span>
      </button>

      <div
        className="accordion-panel"
        style={{ maxHeight: isOpen ? "300px" : "0px" }}
      >
        <p className="accordion-content">{answer}</p>
      </div>
    </div>
  );
}