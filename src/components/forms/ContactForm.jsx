import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import axios from "axios";
import { useParams } from "react-router-dom";
// import * as CONFIG from "../../config"


export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [projectLink, setProjectLink] = useState("");

  const [project, setProject] = useState({
    _id: "",
    uploading: false,
    title: "",
    slug: "",
    price: "",
    loading: false,
  });

  const params = useParams();

  useEffect(() => {
    if (params?.slug) {
      fetchProject();
    }
  }, [params?.slug]);

  const fetchProject = async () => {
    try {
      const { data } = await axios.get(`/contact/${params.slug}`);
      setProject(data?.project);
      // setProjectLink(`${CONFIG.CLIENT_URL}/project/${params.slug}`);
      setProjectLink(`${import.meta.env.VITE_CLIENT_URL}/project/${params.slug}`);

    } catch (err) {
      console.log(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await axios.post("/contact", {
        name,
        email,
        message,
        projectLink,
      });

      if (data?.error) {
        toast.error(data?.error);
        setLoading(false);
      } else {
        toast.success("Message sent successfully!");
        setName("");
        setEmail("");
        setMessage("");
        setLoading(false);
        setProjectLink("");
      }
    } catch (err) {
      console.log(err);
      toast.error("Something went wrong. Try again");
      setLoading(false);
    }
  };

  return (
    <>
      <div className="row">
        <div className="col-lg-8 offset-lg-2">
          <h3 className="mb-5 mt-3 contact-title">
            Inquiry for{" "}
            <a
              href={`http://localhost:5173/project/${params.slug}`}
              target="_blank"
              className="contact-item-link"
            >
              {project?.title}
            </a>
          </h3>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoFocus={true}
            />

            <input
              type="email"
              className="form-control mb-3"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <textarea
              name="message"
              className="form-control mb-3"
              value={message}
              onChange={(e) => setMessage(e.target.value.substring(0, 500))} //limit message up to 500 chars
              placeholder="Write your message (maximum 500 characters)"
              rows="8"
            />

            <button
              className="btn btn-outline-secondary mt-3"
              disabled={!name || !email || !message || loading}
            >
              {loading ? "Please wait..." : "Send enquiry"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
