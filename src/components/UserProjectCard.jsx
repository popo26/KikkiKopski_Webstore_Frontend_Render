import { Link } from "react-router-dom";
import ProjectFeatures from "./ProjectFeatures";

export default function UserProjectCard({ project }) {
  return (
    <div className="col-lg-3 col-md-6 p-4 gx-4 gy-4">
      <Link to={`/user/project/${project.slug}`}>
        <div className="card hoverable shadow">
          <img
            src={project?.photos?.[0].Location}
            alt={`${project?.type}-${project?.location}`}
            className="userProjectCard-img"
          />

          <div className="card-body" style={{ backgroundColor: "black" }}>
            <div className="d-flex justify-content-start">
              <ProjectFeatures project={project} />
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
