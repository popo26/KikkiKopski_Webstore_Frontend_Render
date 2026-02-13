import { useEffect, useState } from "react";
import axios from "axios";
import MyCard from "../../components/MyCard";
import MyUpBtn from "../../components/MyUpBtn";
import { useNavigate, useLocation } from "react-router-dom";
import { GiCrystalEarrings } from "react-icons/gi";
import { GiJewelCrown } from "react-icons/gi";
import { LiaRingSolid } from "react-icons/lia";
import { GiBoxingGloveSurprise } from "react-icons/gi";
import { GiJeweledChalice } from "react-icons/gi";

export default function ProjectsPage() {
  //state
  const [earringProjects, setEarringProjects] = useState([]);
  const [otherProjects, setOtherProjects] = useState([]);
  const [customProjects, setCustomProjects] = useState([]);

  const { state } = useLocation();

  useEffect(() => {
    fetchProjects();
    console.log("earrings --->", earringProjects)
  }, []);

  useEffect(() => {
    if (state) {
      // console.log("State is ", state.size);

      setTimeout(() => {
        document
          .getElementById(`${state.size}`)
          .scrollIntoView({ behavior: "smooth" });
      }, 800);
    } else {
      console.log("No state");
    }
  }, [state]);

  const fetchProjects = async () => {
    try {
      const { data } = await axios.get("/projects");
      setEarringProjects(data.Earrings);
      setOtherProjects(data.Others);
      setCustomProjects(data.CustomWorks);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <MyUpBtn />
      <h1 className="p-5 type-size text-center" id="Earrings">
        <GiCrystalEarrings />{" "}
      </h1>
      <div className="container">
        <div className="row">
          {earringProjects?.map((item) => (
            <MyCard project={item} key={item._id} />
          ))}
        </div>
      </div>

      <h1 className="p-5 type-size text-center" id="Others">
        <GiJewelCrown />
        <LiaRingSolid />
        <GiJeweledChalice />
      </h1>
      <div className="container">
        <div className="row">
          {otherProjects?.map((item) => (
            <MyCard project={item} key={item._id} />
          ))}
        </div>
      </div>

      <h1 className="p-5 type-size text-center" id="CustomWorks">
        <GiBoxingGloveSurprise />
      </h1>
      <div className="container">
        <div className="row">
          {customProjects?.map((item) => (
            <MyCard project={item} key={item._id} />
          ))}
        </div>
      </div>

      {/* <pre>
        {JSON.stringify(
          { renovationProjects, newHomeProjects, multiUnitProjects },
          null,
          4
        )}
      </pre>  */}
    </>
  );
}
