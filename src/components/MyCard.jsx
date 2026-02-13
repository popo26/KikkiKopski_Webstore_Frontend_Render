import { Link } from "react-router-dom";
import { useState } from "react";

export default function MyCard({ project }) {
  const [hover, setHover] = useState(false);

  const onHover = (e) => {
    e.preventDefault();
    setHover(true); // turn true
  };

  const onHoverOver = (e) => {
    e.preventDefault(); // turn false
    setHover(false);
  };

  return (
    <div className="col-lg-3 col-md-6 p-5 gx-4 gy-4">
      <Link to={`/project/${project.slug}`}>
        <div className="card hoverable shadow">
          <img
            src={project?.photos?.[0].Location}
            alt={`${project?.type}-${project?.location}`}
            className="mycard-img"
            onMouseEnter={(e) => onHover(e)}
            onMouseLeave={(e) => onHoverOver(e)}
          />
          {hover && (
            <div className="text-centered">
              <p className="text-popup">{project?.title}</p>
            </div>
          )}
        </div>
      </Link>
    </div>
  );
}
