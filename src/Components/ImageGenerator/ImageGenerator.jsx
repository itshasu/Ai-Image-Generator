import React, { useRef, useState } from 'react';
import './ImageGenerator.css';
import default_image from '../assets/default_image.svg';

const ImageGenerator = () => {

  const [image_url, setImage_url] = useState("/");

  let inputRef = useRef(null);

  const imageGenerator = async () => {
    if (inputRef.current.value === "") {
      return 0;
    }
    const response = await fetch(
      "https://api.openai.com/v1/images/generations",
      {
        method: "POST",
        headers:{
          "Content-Type":"application/json",
          Authorization:
          "Bearer"
        }
      }
    );
  }

  return (
    <div className='ai-image-generator'>
      <div className="header">AI Image <span>Generator</span></div>
      <div className="img-loading">
        <div className="image"> <img src={image_url === "/" ? default_image : image_url} alt="AI Image" /> </div>
      </div>
      <div className="search-box">
        <input type="text" ref={useRef} className='search-input' placeholder='Describe What You Want To See' />
        <div className="generate-btn">Generate</div>
      </div>
    </div>
  )
};

export default ImageGenerator;





// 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