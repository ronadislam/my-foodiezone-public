import React, { useState, useEffect } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { Thumbnails } from "yet-another-react-lightbox/plugins";
import "yet-another-react-lightbox/plugins/thumbnails.css";

const images = [
  { src: "https://i.ibb.co/pBtMgGXb/download.jpg" },
  { src: "https://i.ibb.co/5gfLt9Pr/download.jpg" },
  { src: "https://i.ibb.co/21LqXQzP/download.jpg" },
  { src: "https://i.ibb.co/zT8HLX4b/download.jpg" },
  { src: "https://i.ibb.co/Z1VVcn95/download.jpg" },
  { src: "https://i.ibb.co/xSrG1Fm3/download.jpg" },
  { src: "https://i.ibb.co/ZzGrXvrw/chorizo-mozarella-gnocchi-bake-cropped-9ab73a3.jpg" },
  { src: "https://i.ibb.co/QvkyR0kL/download.jpg" },
  { src: "https://i.ibb.co/9kkt9crL/download.jpg" },
  { src: "https://i.ibb.co/k2fZDFwL/download.jpg" },
];

const Gallery = () => {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  // Optional: Double click on background to toggle dark/light
  const handleDoubleClick = () => {
    document.documentElement.classList.toggle("dark");
  };

  useEffect(() => {
    document.title = "Gallery | Restaurant";
  }, []);

  return (
    <div
      onDoubleClick={handleDoubleClick}
      className="min-h-screen  transition-colors duration-500 flex flex-col items-center justify-center px-4 py-10"
    >
      <h1 className="text-4xl md:text-5xl font-bold text-center text-orange-500 mb-10">
        Our Delicious Gallery
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 max-w-6xl w-full">
        {images.map((img, idx) => (
          <img
            key={idx}
            src={img.src}
            alt={`Gallery Image ${idx + 1}`}
            className="cursor-pointer rounded-xl h-40 w-full object-cover shadow-md hover:scale-105 transition-transform duration-300"
            onClick={() => {
              setIndex(idx);
              setOpen(true);
            }}
          />
        ))}
      </div>

      <Lightbox
        open={open}
        close={() => setOpen(false)}
        index={index}
        slides={images}
        plugins={[Thumbnails]}
      />
    </div>
  );
};

export default Gallery;
