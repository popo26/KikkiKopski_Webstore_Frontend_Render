import Gallery from "react-image-gallery";
import "react-image-gallery/styles/css/image-gallery.css";


export default function MyImageGallery({ images }) {
  return (
    <>
      <Gallery items={images} slideOnThumbnailOver={true} showNav={false}/>
    </>
  );
}
