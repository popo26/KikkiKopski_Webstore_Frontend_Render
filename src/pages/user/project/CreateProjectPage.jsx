import Sidebar from "../../../components/Sidebar";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CreateProjectPage() {
  //experiment
  const [earrings, setEarrings] = useState(false);
  const [others, setOthers] = useState(false);
  const [customWork, setCustomWork] = useState(false);

  //hooks
  const navigate = useNavigate();

  const handleEarrings = () => {
    setEarrings(true);
    setOthers(false);
    setCustomWork(false);
    navigate("/project/create/earrings");
  };

  const handleOthers = () => {
    setEarrings(false);
    setOthers(true);
    setCustomWork(false);
    navigate("/project/create/ringsandothers");
  };

  const handleCustomWork = () => {
    setEarrings(false);
    setOthers(false);
    setCustomWork(true);
    navigate("/project/create/customwork");
  };

  return (
    <div>
      <h1 className="display-1 bg-outline-secondary text-secondary p-5">
        Create Project
      </h1>
      <Sidebar />

      <div
        className="d-flex justify-conent-center align-items-center vh-100"
        style={{ marginTop: "-16%" }}
      >
        <div className="col-lg-4">
          <button
            onClick={handleEarrings}
            className="btn btn-secondary btn-lg col-12 p-5"
          >
            <h1>EARRINGS</h1>
          </button>
        </div>
        <div className="col-lg-4">
          <button
            onClick={handleOthers}
            className="btn btn-secondary btn-lg col-12 p-5"
          >
            <h1>RINGS & OTHERS</h1>
          </button>
        </div>
        <div className="col-lg-4">
          <button
            onClick={handleCustomWork}
            className="btn btn-secondary btn-lg col-12 p-5"
          >
            <h1>CUSTOM WORK</h1>
          </button>
        </div>
      </div>
    </div>
  );
}
