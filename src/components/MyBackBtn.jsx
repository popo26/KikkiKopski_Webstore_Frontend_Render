import { useNavigate } from "react-router-dom";
import { IoMdArrowBack } from "react-icons/io";

export default function MyBackBtn() {
  const navigate = useNavigate();

  return (
    <>
      <IoMdArrowBack
        onClick={() => navigate(-1)}
        className="back-btn pointer arrow"
      />
    </>
  );
}
