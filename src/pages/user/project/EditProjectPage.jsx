import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import ImageUpload from "../../../components/forms/ImageUpload";
import Sidebar from "../../../components/Sidebar";
import { IoTrashBin } from "react-icons/io5";

export default function EditProjectPage({ type }) {
  const [project, setProject] = useState({
    _id: "",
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
  const params = useParams();

  useEffect(() => {
    if (params?.slug) {
      fetchProject();
    }
  }, [params?.slug]);

  const fetchProject = async () => {
    try {
      const { data } = await axios.get(`/project/${params.slug}`);
      setProject(data.project);
    } catch (err) {
      console.log(err);
    }
  };

  const handleClick = async () => {
    try {
      //validation
      if (!project.photos?.length) {
        toast.error("Photo is required");
        return;
      } else if (!project.materials) {
        toast.error("Materials are required");
        return;
      } else if (!project.description) {
        toast.error("Description is required");
        return;
      } else {
        // make API put request
        setProject({ ...project, loading: true });

        const { data } = await axios.put(`/project/${project._id}`, project);
        if (data?.error) {
          toast.error(data.error);
          setProject({ ...project, loading: false });
        } else {
          toast.success("Project updated successfully");
          setProject({ ...project, loading: false });
          navigate("/dashboard");
        }
      }
    } catch (err) {
      console.log(err);
      setProject({ ...project, loading: false });
    }
  };

  const handleDelete = async () => {
    const answer = window.confirm("Delete this project?");
    if (!answer) return;
    setProject({ ...project, loading: true });

    try {
      // make API put request
      //remove images from AWS first
      for (let photo of project.photos) {
        //console.log(photo.Key)
        const { data } = await axios.post("/remove-image", photo);
        if (data?.ok) {
          setProject((prev) => ({
            ...prev,
            photos: prev.photos.filter((p) => p.Key !== photo.Key),
            uploading: false,
          }));
        }
      }

      //Then delete project itself
      const { data } = await axios.delete(`/project/${project._id}`);
      if (data?.error) {
        toast.error(data.error);
        setProject({ ...project, loading: false });
      } else {
        toast.success("Project deleted successfully");
        setProject({ ...project, loading: false });
        navigate("/dashboard");
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <h1 className="display-1 bg-outline-secondary text-secondary p-5">
        Edit Project
      </h1>
      <Sidebar />
      <div className="container">
        <div className="text-right mt-2 mb-3">
          <button className="btn btn-danger mt-2" onClick={handleDelete}>
            Detete Project
            <IoTrashBin color="white" size="2rem" />
          </button>
        </div>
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
              onChange={(e) =>
                setProject({ ...project, title: e.target.value })
              }
            />
          </div>

          <div className="col-lg-12">
            <label for="materials" class="form-label">
              Materials
            </label>
            <input
              id="materials"
              type="text"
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
              id="price"
              type="text"
              className="form-control mb-3"
              placeholder="Price"
              value={project.price}
              onChange={(e) =>
                setProject({ ...project, price: e.target.value })
              }
            />
          </div>

          <div className="col-lg-12">
            <label for="description" class="form-label">
              Description
            </label>
            <textarea
              rows="10"
              id="description"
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
              rows="5"
              id="testimonial_description"
              className="form-control mb-3"
              placeholder="Enter the name of person for testimonial "
              value={project.testimonial_description}
              onChange={(e) =>
                setProject({
                  ...project,
                  testimonial_description: e.target.value,
                })
              }
            />
          </div>
        </div>

        <button
          onClick={handleClick}
          className={`btn btn-warning mb-5 ${
            project.loading ? "disabled" : ""
          }`}
        >
          {project.loading ? "Saving..." : "Submit"}
        </button>

        {/* <pre>{JSON.stringify(project, null, 4)}</pre> */}
      </div>
    </div>
  );
}
