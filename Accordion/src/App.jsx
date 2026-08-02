import Accordion from "./components/Accordion";
import "./App.css";

const faqData = [
  {
    question: "What is React?",
    answer:
      "React is a JavaScript library for building user interfaces, maintained by Meta and a community of developers.",
  },
  {
    question: "What is a hook?",
    answer:
      "Hooks are functions that let you use state and other React features inside function components, like useState and useEffect.",
  },
  {
    question: "Can I open multiple items at once?",
    answer:
      "Yes, pass allowMultiple to the Accordion component to let more than one item stay open at a time.",
  },
];

export default function App() {
  return (
    <div className="App">
      <div className="container">
        <h1>FAQ</h1>
        <Accordion items={faqData} allowMultiple={false} />
      </div>
    </div>
  );
}