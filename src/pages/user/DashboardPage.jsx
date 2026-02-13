import Sidebar from "../../components/Sidebar";
import { useAuth } from "../../context/auth";
import { useState, useEffect } from "react";
import axios from "axios";
import UserProjectCard from "../../components/UserProjectCard";
import Up from "../../components/MyUpBtn";

export default function DashboardPage() {
  //context
  const [auth, setAuth] = useAuth();
  //state
  const [projects, setProjects] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  // const seller = auth.user?.role?.includes("Seller") ---reminder for Admin

  useEffect(() => {
    fetchProjects();
  }, [auth.token !== ""]);

  useEffect(() => {
    if (page === 1) return;

    loadMore();
  }, [page]);

  const fetchProjects = async () => {
    try {
      const { data } = await axios.get(`/user-projects/${page}`);
      setProjects(data.projects);
      setTotal(data.total);
    } catch (err) {
      console.log(err);
    }
  };

  const loadMore = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(`/user-projects/${page}`);
      setProjects([...projects, ...data.projects]);
      setTotal(data.total);
      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };

  return (
    <div>
    <Up/>
      <h1 className="display-1 bg-outline-secondary text-secondary p-5">Dashboard</h1>
      <Sidebar />

      <div className="container">
        <div className="row">
          <div className="col-lg-8 offset-lg-2 mt-2 mb-2">
            <p className="text-center text-secondary">Total {total} projects found</p>
          </div>
        </div>

        <div className="row">
          {projects?.map((project) => (
            <UserProjectCard project={project} key={project._id}/>
          ))}
        </div>

        {projects?.length < total ? (
          <div className="row">
            <div className="col text-center mt-4 mb-4">
              <button
                disabled={loading}
                className="btn btn-outline-secondary"
                onClick={(e) => {
                  e.preventDefault();
                  setPage(page + 1);
                }}
              >
                {loading
                  ? "Loading..."
                  : `${projects?.length}/${total} Load more`}
              </button>
            </div>
          </div>
        ) : (
          ""
        )}
      </div>
    </div>
  );
}
