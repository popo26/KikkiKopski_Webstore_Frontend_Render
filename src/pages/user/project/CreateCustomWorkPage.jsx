import Sidebar from "../../../components/Sidebar";
import ProjectForm from "../../../components/forms/ProjectForm";

export default function CreateCustomWorkPage() {
  return (
    <div>
      <h1 className="display-1 bg-outline-secondary text-light p-5">
        Custom Work
      </h1>
      <Sidebar />
      <div className="container mt-2">
        <ProjectForm type="CUSTOM WORK" />
      </div>
    </div>
  );
}
