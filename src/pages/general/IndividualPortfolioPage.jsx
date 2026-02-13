import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import MyImageGallery from "../../components/MyImageGallery";
import sampleImage from "../../assets/logo.png";
import MyBackBtn from "../../components/MyBackBtn";
import MyUpBtn from "../../components/MyUpBtn";
import { RiDoubleQuotesL } from "react-icons/ri";
import { RiDoubleQuotesR } from "react-icons/ri";
import { GrContact } from "react-icons/gr";
import { OverlayTrigger, Tooltip } from "react-bootstrap";

export default function IndividualPortfolioPage() {
  const [project, setProject] = useState({});
  const params = useParams();

  const tooltipContact = <Tooltip id="tooltip">QEUSTION?</Tooltip>;

  useEffect(() => {
    if (params?.slug) fetchProject();
  }, [params?.slug]);

  const fetchProject = async () => {
    try {
      const { data } = await axios.get(`/project/${params.slug}`);
      setProject(data?.project);
    } catch (err) {
      console.log(err);
    }
  };

  const generatePhotosArray = (images) => {
    if (images?.length > 0) {
      let arr = [];
      images.map((image) =>
        arr.push({
          original: image.Location,
          thumbnail: `${image.Location}`,
          // thumbnailHeight:
          // thumbnailWidth:250,
          // originalWidth:100,
          originalHeight: "600vh",
          thumbnailClass: "custom-thumbnail-style",
          originalClass: "custom-original-style",
        })
      );
      return arr;
    } else {
      return [
        {
          original: sampleImage,
          thumbnail: sampleImage,
        },
      ];
    }
  };

  return (
    <div>
      <MyBackBtn />
      <MyUpBtn />

      <div className="container-fluid individualportfolio-main-div">
        <div className="row">
          <h2 className="mt-2 text-secondary">{project?.title}</h2>

          <div className="col-lg-6 mt-4">
            <MyImageGallery images={generatePhotosArray(project?.photos)} />
          </div>

          <div className="col-lg-6 project-info">
            <button className="btn btn-lg btn-secondary disabled">
              {project.type ? project.type : ""}
            </button>

            <OverlayTrigger placement="top" overlay={tooltipContact}>
              <a
                className="nav-link"
                href={`/contact/${project?.slug}`}
                style={{ cursor: "pointer", float: "right" }}
              >
                <GrContact size="3rem" color="rgb(155, 130, 49)"/>
              </a>
            </OverlayTrigger>

            <table style={{ width: "100%", color: "#adafae" }} className="mt-5">
              <tr>
                <th>Materials</th>
                <td>{project?.materials}</td>
              </tr>
              <tr>
                <th>Price</th>
                <td>{project?.price}</td>
              </tr>

            </table>

            <p className="project-description mt-4">{project?.description}</p>
            {/* <p>{project?.description?.replaceAll(".","<br/><br/>")}</p> */}

            {project?.testimonial_description ? (
              <>
                <br />
                <br />
                <h3 className="testimonial">What the client had to say...</h3>
                <p
                  style={{ lineHeight: "2rem", fontSize: "1.3rem" }}
                  className="testimonial"
                >
                  <i>
                    {" "}
                    <RiDoubleQuotesL size="2rem" />
                    {project?.testimonial_description}{" "}
                    <RiDoubleQuotesR size="2rem" />
                  </i>
                </p>

                <p style={{ float: "right" }} className="testimonial">
                  <em>
                    {project?.testimonial_name && (
                      <>{project.testimonial_name}, </>
                    )}
                    {project?.testimonial_role && (
                      <>{project.testimonial_role}, </>
                    )}
                    {project?.testimonial_company && (
                      <>{project.testimonial_company}</>
                    )}
                  </em>
                </p>
              </>
            ) : (
              ""
            )}
          </div>
        </div>
      </div>

      {/* <pre>{JSON.stringify({ project }, null, 4)}</pre> */}
    </div>
  );
}
