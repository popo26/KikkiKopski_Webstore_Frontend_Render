import Sidebar from "../../components/Sidebar";
import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export default function SettingsPage() {
  //state
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const { data } = await axios.put("/update-password", {
        password,
      });
      if (data?.error) {
        toast.error(data.error);
        setLoading(false);
      } else {
        setLoading(false);
        toast.success("Password updated");
      }
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="display-1 bg-outline-secondary text-secondary p-5">
        Settings
      </h1>
      <Sidebar />
      <div className="container mt-2">
        <div className="row p-5">
          <div className="col-lg-8 offset-lg-2 mt-2">
            <form onSubmit={handleSubmit}>
              <input
                type="password"
                placeholder="Update your password"
                className="form-control mb-4"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button
                className="btn btn-outline-secondary col-12 mb-4"
                disabled={loading}
              >
                {loading ? "Processing" : "Update password"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
