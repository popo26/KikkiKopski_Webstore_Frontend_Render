import Sidebar from "../../../components/Sidebar";
import ProjectForm from "../../../components/forms/ProjectForm";

export default function CreateOthersPage() {
  return (
    <div>
      <h1 className="display-1 bg-outline-secondary text-light p-5">
        Rings & Others
      </h1>
      <Sidebar />
      <div className="container mt-2">
        <ProjectForm type="RINGS & OTHERS" />
      </div>
    </div>
  );
}
