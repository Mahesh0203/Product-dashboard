import { AiOutlineLoading3Quarters } from "react-icons/ai";

export default function Loader({ text = "Loading Products..." }) {
  return (
    <div className="loader-container">
      <AiOutlineLoading3Quarters className="spinner" size={50} />
      <p className="loader-text">{text}</p>
    </div>
  );
}
