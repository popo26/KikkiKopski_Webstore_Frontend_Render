import MyBackBtn from "../../components/MyBackBtn";
import ContactForm from "../../components/forms/ContactForm";
import MyUpBtn from "../../components/MyUpBtn";

export default function ContactPage() {
  return (
    <>
      <MyBackBtn />
      <MyUpBtn />
      <div className="container-fluid contact-main-div">
        <div className="row mt-2">
          <div className="col-lg-12">
            <ContactForm />
          </div>
        </div>
      </div>
    </>
  );
}
