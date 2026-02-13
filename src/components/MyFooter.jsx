import { FaInstagram } from "react-icons/fa";
import { LuFacebook } from "react-icons/lu";
import { TiStar } from "react-icons/ti";
import { FaDAndD } from "react-icons/fa";
import { FaRegKissWinkHeart } from "react-icons/fa";

export default function MyFooter() {
  return (
    <div className="text-center p-4 bg-outline-dark mt-4 footer">
      <h5>Feel Good Creations</h5>
      <div>
        <a
          href="https://www.instagram.com/kikkikopski/"
          target="_blank"
          className="social-link"
        >
          <span className="social-icon">
            <FaInstagram />
          </span>
        </a>
        <a
          href="https://www.facebook.com/kikkikopskijewellery/"
          target="_blank"
          className="social-link"
        >
          <span className="social-icon">
            <LuFacebook />
          </span>
        </a>
      </div>
      <p className="mt-3">
        &copy; {new Date().getFullYear()} All rights reserved
      </p>
      <p className="mt-3"><span style={{fontSize:"smaller"}}>
        Powered by{" "}
        <a
          href="https://aioakenfull.com/"
          target="_blank"
          className="power-link"
        >
          Ai
          <TiStar />O
        </a>{" "}
        <FaDAndD /> My gorgeous models <FaRegKissWinkHeart /></span>
      </p>
    </div>
  );
}
