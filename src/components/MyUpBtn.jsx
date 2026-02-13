import { IoMdArrowUp } from "react-icons/io";
import { FaCircleArrowUp } from "react-icons/fa6";

export default function MyUpBtn() {
  const handleUp = () => {
    window.scrollTo({ top: 0, left: 0, behaviour: "smooth" });
  };
  return (
    <div className="up-btn pointer" onClick={handleUp}>
      <IoMdArrowUp className="arrow" />
    </div>
  );
}
