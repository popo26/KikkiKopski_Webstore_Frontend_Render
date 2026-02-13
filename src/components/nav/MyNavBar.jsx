import { useAuth } from "../../context/auth";
import { useNavigate, Link } from "react-router-dom";
import logo from "../../assets/logo.png";
import { GiCrystalEarrings } from "react-icons/gi";
import { GiJewelCrown } from "react-icons/gi";
import { FaFortAwesome } from "react-icons/fa";
import { SiAboutdotme } from "react-icons/si";
import { LiaRingSolid } from "react-icons/lia";
import { GiBoxingGloveSurprise } from "react-icons/gi";
import { GiJeweledChalice } from "react-icons/gi";
import { OverlayTrigger, Tooltip } from "react-bootstrap";

export default function MyNavBar() {
  //context
  const [auth, setAuth] = useAuth();
  //hook
  const navigate = useNavigate();

  const tooltipHome = <Tooltip id="tooltip">HOME</Tooltip>;
  const tooltipEarrings = <Tooltip id="tooltip">EARRINGS</Tooltip>;
  const tooltipOthers = <Tooltip id="tooltip">RINGS & OTHERS</Tooltip>;
  const tooltipCustomWorks = <Tooltip id="tooltip">CUSTOM WORKS</Tooltip>;
  const tooltipAbout = (
    <Tooltip id="tooltip">
      ABOUT KIKKI. <p>Relax! Loading takes time.</p>
    </Tooltip>
  );

  const logout = () => {
    setAuth({ user: null, token: "", refreshToken: "" });
    localStorage.removeItem("auth");
    navigate("/login"); //Not working
  };

  const loggedIn =
    auth.user !== null && auth.token !== "" && auth.refreshToken !== "";

  return (
    <>
      <nav className="navbar navbar-light">
        <div className="container-fluid">
          <div className="nav-container">
            <div>
              <a className="navbar-brand" href="/">
                <img src={logo} className="nav-logo" alt="logo" />
              </a>
            </div>
            <div className="nav-brand-message-div"></div>
          </div>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#offcanvasNavbar"
            aria-controls="offcanvasNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div
            className="offcanvas offcanvas-end"
            tabIndex="-1"
            id="offcanvasNavbar"
            aria-labelledby="offcanvasNavbarLabel"
          >
            <div className="offcanvas-header">
              <h5 className="offcanvas-title" id="offcanvasNavbarLabel">
                <img src={logo} className="nav-logo" alt="logo" />{" "}
              </h5>
              <button
                type="button"
                className="btn-close text-reset"
                data-bs-dismiss="offcanvas"
                aria-label="Close"
              ></button>
            </div>
            <div className="offcanvas-body body-background text-center">
              <ul className="navbar-nav justify-content-end flex-grow-1 pe-3">
                <li className="nav-item">
                  <OverlayTrigger placement="top" overlay={tooltipHome}>
                    <a className="nav-link" aria-current="page" href="/">
                      <FaFortAwesome size="3rem" />
                    </a>
                  </OverlayTrigger>
                </li>

                <br />
                <br />

                <li className="nav-item">
                  <div>
                    <OverlayTrigger placement="top" overlay={tooltipEarrings}>
                      <a
                        data-bs-dismiss="offcanvas"
                        className="nav-link project-nav text-center"
                        style={{ cursor: "pointer" }}
                        onClick={() => {
                          navigate("/projects", {
                            state: {
                              size: "Earrings",
                            },
                          });
                        }}
                      >
                        <GiCrystalEarrings size="3rem" />
                      </a>
                    </OverlayTrigger>

                    <br />

                    <OverlayTrigger placement="top" overlay={tooltipOthers}>
                      <a
                        data-bs-dismiss="offcanvas"
                        className="nav-link project-nav text-center"
                        style={{ cursor: "pointer" }}
                        onClick={() => {
                          navigate("/projects", {
                            state: {
                              size: "Others",
                            },
                          });
                        }}
                      >
                        <GiJewelCrown size="3rem" />
                        <LiaRingSolid size="3rem" />
                        <GiJeweledChalice size="3rem" />
                      </a>
                    </OverlayTrigger>
                    <br />

                    <OverlayTrigger
                      placement="top"
                      overlay={tooltipCustomWorks}
                    >
                      <a
                        data-bs-dismiss="offcanvas"
                        className="nav-link project-nav text-center"
                        style={{ cursor: "pointer" }}
                        onClick={() => {
                          navigate("/projects/", {
                            state: {
                              size: "CustomWorks",
                            },
                          });
                        }}
                      >
                        <GiBoxingGloveSurprise size="3rem" />
                      </a>
                    </OverlayTrigger>
                  </div>

                  <br />
                  <br />

                  <OverlayTrigger placement="top" overlay={tooltipAbout}>
                    <a
                      className="nav-link"
                      href="https://kikkikopski.onrender.com/"
                      target="_blank"
                      style={{ cursor: "pointer" }}
                    >
                      <SiAboutdotme size="3rem" />
                    </a>
                  </OverlayTrigger>

                  <br />
                </li>

                <br />

                {loggedIn ? (
                  <li className="nav-item dropdown">
                    <a
                      className="nav-link dropdown-toggle"
                      href="#"
                      id="offcanvasNavbarDropdown"
                      role="button"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                      style={{ fontSize: "2rem" }}
                    >
                      {auth?.user?.name ? auth.user.name : auth.user.username}
                    </a>
                    <ul
                      className="dropdown-menu"
                      aria-labelledby="offcanvasNavbarDropdown"
                    >
                      <li>
                        <a
                          className="dropdown-item"
                          href="/dashboard"
                          style={{ cursor: "pointer" }}
                        >
                          DASHBOARD
                        </a>
                      </li>
                      <li>
                        <a
                          data-bs-dismiss="offcanvas"
                          className="dropdown-item"
                          onClick={logout}
                          style={{ cursor: "pointer" }}
                        >
                          LOGOUT
                        </a>
                      </li>
                    </ul>
                  </li>
                ) : (
                  ""
                )}
              </ul>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
