export default function ProjectFeatures({ project }) {
  return (
    <>
      <div>
        <button className="btn btn-dark disabled mb-2">{project?.type}</button>

        <p style={{ color: "white", backgroundColor: "black" }}>
          {project?.title}
        </p>
        <p style={{ color: "#808080", backgroundColor: "black" }}>
          {project?.location}
        </p>
      </div>
    </>
  );
}
