import Sidebar from "../../components/Sidebar";
import { useState, useEffect } from "react";
import { useAuth } from "../../context/auth";
import axios from "axios";
import toast from "react-hot-toast";
import slugify from "slugify";

export default function ProfilePage() {
  //context
  const [auth, setAuth] = useAuth();

  //state
  const [username, setUsername] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [photo, setPhoto] = useState("");
  const [uploading, setUploading] = useState(false);


  useEffect(() => {
    if (auth.user) {
      setUsername(auth.user?.username);
      setName(auth.user?.name);
      setEmail(auth.user?.email);
      setPhoto(auth.user?.photo);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
    
      setLoading(true);
      const { data } = await axios.put("/update-profile", {
        username,
        name,
        email,
      });
      if (data?.error) {
        toast.error(data.error);
      } else {
        setAuth({ ...auth, user: data });

        let fromLS = JSON.parse(localStorage.getItem("auth"));
        fromLS.user = data;
        localStorage.setItem("auth", JSON.stringify(fromLS));
        setLoading(false);
        toast.success("Profile updated");
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <h1 className="display-1 bg-outline-secondary text-secondary p-5">
        Profile
      </h1>
      <Sidebar />
      <div className="container mt-2">
        <div className="row p-5">
          <div className="col-lg-8 offset-lg-2 mt-2">
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Update your username"
                className="form-control mb-4"
                value={username}
                onChange={(e) =>
                  setUsername(slugify(e.target.value.toLowerCase()))
                }
              />

              <input
                type="text"
                placeholder="Enter your name"
                className="form-control mb-4"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <input
                type="email"
                className="form-control mb-4"
                value={email}
                disabled={true}
              />
              <button
                className="btn btn-outline-secondary col-12 mb-4"
                disabled={loading}
              >
                {loading ? "Processing" : "Update profile"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
