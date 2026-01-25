import React from 'react';

import img1 from'../assets/keeru.jpg';
import img2 from'../assets/usha.jpg.jpg';
import img3 from'../assets/imag.png';
const images=[img1,img2,img3];

function gallery(){
    return(
        <div className="gallery">
            {images.map((img,index)=>(
                <img key={index}src={img}alt={`gallery-${index}`}/>
        ))}
        </div>
    );
}
export default gallery;