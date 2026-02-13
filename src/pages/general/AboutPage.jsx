// import sample1 from "../../assets/log.png";
import Figure from "react-bootstrap/Figure";
import MyBackBtn from "../../components/MyBackBtn";
import MyUpBtn from "../../components/MyUpBtn";
import { GiJellyfish } from "react-icons/gi";

export default function AboutPage() {
  return (
    <>
      <MyBackBtn />
      <MyUpBtn />
      <div className="container-fluid about-main-div">
        <div className="row mt-2">
          <div className="col-lg-6">
            <div className="AboutPage-left">
              <h1 className="about-title">About me</h1>
              <div className="about-description">
                <p>
                  Maecenas cursus viverra urna quis luctus. Ut at lacus auctor,
                  condimentum ligula sodales, congue ante. Mauris sollicitudin
                  mi gravida feugiat fringilla. Sed molestie ante eros.
                  Phasellus ut dolor leo. Phasellus eros urna, porttitor quis
                  elit sed, hendrerit fermentum mauris. Cras imperdiet mi vel ex
                  eleifend laoreet. Sed a ullamcorper mi. Sed ac quam placerat,
                  egestas quam viverra, feugiat turpis. Nulla a eros sed urna
                  suscipit pretium sed id lectus. Morbi eget mi eget ante
                  imperdiet aliquam id eu est. Curabitur ut metus tellus.
                  Phasellus maximus neque vel nibh vehicula, ut semper libero
                  molestie. Donec orci neque, commodo ut mattis a, lobortis sit
                  amet nunc.
                </p>
                <p>
                  Praesent suscipit dapibus orci sit amet efficitur. Cras at
                  ligula vel mauris molestie fermentum vitae in tortor. Duis
                  posuere nibh tincidunt congue rutrum. Nulla sed est mauris.
                  Sed tempus mollis iaculis. Sed efficitur a orci vel lobortis.
                  Fusce mattis, augue at rutrum finibus, libero velit semper
                  odio, nec viverra dolor quam eget elit.
                </p>
              </div>
              <section className="about-contact">
                <div>
                  <a
                    href="https://kikkikopski.onrender.com/"
                    target="_blank"
                    className="social-link"
                  >
                    <span className="social-icon">
                      <GiJellyfish size="4rem" />
                    </span>
                  </a>
                </div>
              </section>
            </div>
          </div>
          <div className="col-lg-1"></div>

          <div className="col-lg-4">
            {/* <img src={sample1} width="100%" /> */}
            <Figure.Caption>
              Nulla vitae elit libero, a pharetra augue mollis interdum.
            </Figure.Caption>
          </div>
        </div>
      </div>
    </>
  );
}
