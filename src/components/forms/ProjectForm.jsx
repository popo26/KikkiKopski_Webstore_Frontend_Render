import { useState } from "react";
import ImageUpload from "./ImageUpload";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function ProjectForm({ type }) {
  const [project, setProject] = useState({
    type,
    photos: [],
    uploading: false,
    title: "",
    materials: "",
    price: "",
    description: "",
    testimonial_name: "",
    testimonial_role: "",
    testimonial_company: "",
    testimonial_description: "",
    loading: false,
  });

  const navigate = useNavigate();

  const handleClick = async () => {
    try {
      setProject({ ...project, loading: true });
      const { data } = await axios.post("/project", project);
      if (data?.error) {
        toast.error(data.error);
        setProject({ ...project, loading: false });
      } else {
        toast.success("Project created successfully");
        setProject({ ...project, loading: false });
        navigate("/dashboard");
      }
    } catch (err) {
      console.log(err);
      setProject({ ...project, loading: false });
    }
  };

  return (
    <div>
      <ImageUpload project={project} setProject={setProject} />

      <div className="row">
        <div className="col-lg-12">
          <label for="title" class="form-label">
            Title
          </label>
          <input
            id="title"
            type="text"
            className="form-control mb-3"
            placeholder="Enter title"
            value={project.title}
            onChange={(e) => setProject({ ...project, title: e.target.value })}
          />
        </div>

        <div className="col-lg-12">
          <label for="materials" class="form-label">
            Materials
          </label>
          <input
            type="text"
            id="materials"
            className="form-control mb-3"
            placeholder="Materials"
            value={project.materials}
            onChange={(e) =>
              setProject({ ...project, materials: e.target.value })
            }
          />
        </div>

        <div className="col-lg-12">
          <label for="price" class="form-label">
            Price
          </label>
          <input
            type="text"
            id="price"
            className="form-control mb-3"
            placeholder="Price"
            value={project.price}
            onChange={(e) => setProject({ ...project, price: e.target.value })}
          />
        </div>

        <div className="col-lg-12">
          <label for="description" class="form-label">
            Description
          </label>
          <textarea
            id="description"
            rows="10"
            className="form-control mb-3"
            placeholder="Enter description"
            value={project.description}
            onChange={(e) =>
              setProject({ ...project, description: e.target.value })
            }
          />
        </div>

        <div className="col-lg-12">
          <label for="testimonial_name" class="form-label">
            Testimonial - Name
          </label>
          <input
            id="testimonial_name"
            type="text"
            className="form-control mb-3"
            placeholder="Enter the name of person for testimonial "
            value={project.testimonial_name}
            onChange={(e) =>
              setProject({ ...project, testimonial_name: e.target.value })
            }
          />
        </div>

        <div className="col-lg-12">
          <label for="testimonial_role" class="form-label">
            Testimonial - Role
          </label>
          <input
            id="testimonial_role"
            type="text"
            className="form-control mb-3"
            placeholder="Enter the role of person for testimonial "
            value={project.testimonial_role}
            onChange={(e) =>
              setProject({ ...project, testimonial_role: e.target.value })
            }
          />
        </div>

        <div className="col-lg-12">
          <label for="testimonial_company" class="form-label">
            Testimonial - Company name
          </label>
          <input
            id="testimonial_company"
            type="text"
            className="form-control mb-3"
            placeholder="Enter the company name for testimonial "
            value={project.testimonial_company}
            onChange={(e) =>
              setProject({ ...project, testimonial_company: e.target.value })
            }
          />
        </div>

        <div className="col-lg-12">
          <label for="testimonial_description" class="form-label">
            Testimonial - Description
          </label>
          <textarea
            id="testimonial_description"
            rows="5"
            className="form-control mb-3"
            placeholder="Enter the name of person for testimonial (maximum 500 characters) "
            value={project.testimonial_description}
            onChange={(e) =>
              setProject({
                ...project,
                testimonial_description: e.target.value.substring(0, 500),
              })
            }
          />
        </div>
      </div>
      <button
        onClick={handleClick}
        className={`btn btn-warning mb-5 ${project.loading ? "disabled" : ""}`}
      >
        {project.loading ? "Saving..." : "Submit"}
      </button>

      {/* <pre>{JSON.stringify(project, null, 4)}</pre> */}
    </div>
  );
}
