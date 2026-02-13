import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import logo from "../../assets/logo.png";

export default function HomePage() {
  const [randomPhoto, setRandomPhoto] = useState([]);
  const [project, setProject] = useState([]);

  useEffect(() => {
    fetchProjects();
    console.log(randomPhoto)
  }, []);

  const fetchProjects = async () => {
    try {
      const { data } = await axios.get("/projects");
      // console.log ("data => ", data)

      //If all of the 3 types has 0 length, display a default photo.

      //If any of the 3 types has 0 length, only use the ones with length.
      let totalCount = 160;
      for (let item in data) {
        // console.log("item --->", data[item])
        if (item === "Earrings" && data[item].length === 0) {
          totalCount = totalCount - 10;
        }
        if (item === "Others" && data[item].length === 0) {
          totalCount = totalCount - 50;
        }
        if (item === "CustomWorks" && data[item].length === 0) {
          totalCount = totalCount - 100;
        }
      }

      if (totalCount === 0) {
        setRandomPhoto(logo);
      } else if (totalCount === 10) {
        const random =
          data.Earrings[Math.floor(Math.random() * data.Earrings.length)];
        setProject(random);
        setRandomPhoto(random.photos[0].Location);
      } else if (totalCount === 50) {
        const random =
          data.Others[Math.floor(Math.random() * data.Others.length)];
        setProject(random);
        setRandomPhoto(random.photos[0].Location);
      } else if (totalCount === 60) {
        const random = Math.floor(Math.random() * 2);
        if (random === 0) {
          const random2 =
            data.Earrings[Math.floor(Math.random() * data.Earrings.length)];
          setProject(random2);
          setRandomPhoto(random2.photos[0].Location);
        } else {
          const random2 =
            data.Others[Math.floor(Math.random() * data.Others.length)];
          setProject(random2);
          setRandomPhoto(random2.photos[0].Location);
        }
      } else if (totalCount === 100) {
        const random =
          data.CustomWorks[Math.floor(Math.random() * data.CustomWorks.length)];
        setProject(random);
        setRandomPhoto(random.photos[0].Location);
      } else if (totalCount === 110) {
        const random = Math.floor(Math.random() * 2);
        if (random === 0) {
          const random2 =
            data.Earrings[Math.floor(Math.random() * data.Earrings.length)];
          setProject(random2);
          setRandomPhoto(random2.photos[0].Location);
        } else {
          const random2 =
            data.CustomWorks[
              Math.floor(Math.random() * data.CustomWorks.length)
            ];
          setProject(random2);
          setRandomPhoto(random2.photos[0].Location);
        }
      } else if (totalCount === 150) {
        const random = Math.floor(Math.random() * 2);
        if (random === 0) {
          const random2 =
            data.Others[Math.floor(Math.random() * data.Others.length)];
          setProject(random2);
          setRandomPhoto(random2.photos[0].Location);
        } else {
          const random2 =
            data.CustomWorks[
              Math.floor(Math.random() * data.CustomWorks.length)
            ];
          setProject(random2);
          setRandomPhoto(random2.photos[0].Location);
        }
      } else {
        const random = Math.floor(Math.random() * 3);
        if (random === 0) {
          const random2 =
            data.Earrings[Math.floor(Math.random() * data.Earrings.length)];
          setProject(random2);
          setRandomPhoto(random2.photos[0].Location);
        } else if (random === 1) {
          const random2 =
            data.Others[Math.floor(Math.random() * data.Others.length)];
          setProject(random2);
          setRandomPhoto(random2.photos[0].Location);
        } else {
          const random2 =
            data.CustomWorks[
              Math.floor(Math.random() * data.CustomWorks.length)
            ];
          setProject(random2);
          setRandomPhoto(random2.photos[0].Location);
        }
      }

      //If all of them has more than 0 length, randomise 0,1, and 2, then if 0->Renovations, if 1-> New homes, 2-> Multi Unit, then move to the right logic.
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      {randomPhoto ? (
        <div>
          <div className="home-main">
            <Link to={`/project/${project.slug}`}>
              <img src={randomPhoto} />
            </Link>
          </div>
        </div>
      ) : (
        <p className="display-1">
          <br />
          Nothing to show
          <br />
        </p>
      )}
    </div>
  );
}
