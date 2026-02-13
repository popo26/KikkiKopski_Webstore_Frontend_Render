import Sidebar from "../../../components/Sidebar";
import ProjectForm from "../../../components/forms/ProjectForm";

export default function CreateEarringsPage() {
  return (
    <div>
      <h1 className="display-1 bg-outline-secondary text-secondary p-5">
        EARRINGS
      </h1>
      <Sidebar />
      <div className="container mt-2">
        <ProjectForm type="EARRINGS" />
      </div>
    </div>
  );
}
