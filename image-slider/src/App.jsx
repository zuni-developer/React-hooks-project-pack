import ImageSlider from "./components/ImageSlider";
import "./App.css";

const images = [
  "https://picsum.photos/id/1015/800/450",
  "https://picsum.photos/id/1016/800/450",
  "https://picsum.photos/id/1018/800/450",
  "https://picsum.photos/id/1025/800/450",
];

export default function App() {
  return (
    <div className="App">
      <ImageSlider images={images} autoPlay={false} />
    </div>
  );
}