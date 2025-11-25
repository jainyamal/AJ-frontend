import React from 'react';
import 'react-responsive-carousel/lib/styles/carousel.min.css'; // Import styles
import { Carousel } from 'react-responsive-carousel';
import ban1 from '../../assets/ban1.jpeg';
import ban2 from '../../assets/ban2.jpeg';
import ban3 from '../../assets/ban3.jpeg';
import ban4 from '../../assets/ban4.jpeg';

const BannerSlider = () => {
  return (
    <Carousel autoPlay infiniteLoop showThumbs={false}>
      <div>
        <img src={ban1} alt="Slide 1" />
        {/* <p className="legend">Slide 1</p> */}
      </div>
      <div>
        <img src={ban2} alt="Slide 2" />
        {/* <p className="legend">Slide 2</p> */}
      </div>
      <div>
        <img src={ban3} alt="Slide 3" />
        {/* <p className="legend">Slide 3</p> */}
      </div>
      <div>
        <img src={ban4} alt="Slide 4" />
        {/* <p className="legend">Slide 3</p> */}
      </div>
    </Carousel>
  );
};

export default BannerSlider;
