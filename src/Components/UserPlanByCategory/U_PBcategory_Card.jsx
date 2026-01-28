import React from 'react';
import styles from '../../Styles/UserPlanByCategory/U_PBcategory_Card.module.css';
import { Link } from 'react-router-dom';
// import styles from '../../Styles/UserPlanByEvent/U_PB_Home.module.css';

const U_PBcategory_Card = ({ data, imageType }) => {
  // Function to choose an image URL based on the type
  const getPlaceholderImage = (type) => {
    switch (type) {
      case 'venue':
        // Beautiful banquet hall image
        return 'https://images.venuebookingz.com/17974-1485519787-wm-Tabla-kukatpally1.jpg';
      case 'catering':
        // Delicious buffet setup
        return 'https://media.istockphoto.com/id/175506580/photo/luxury-buffet.jpg?s=612x612&w=0&k=20&c=--XhWIS-ay9tgXjXNXlrtTs2wRG97JZLB4sqFE_Vx24=';
      case 'decoration':
        // Elegant floral wedding stage
        return 'https://img.staticmb.com/mbcontent/images/crop/uploads/2023/8/Heaven_4_0_1200.jpg.webp';
      default:
        // Fallback image
        return 'https://placehold.co/300x150?text=No+Image';
    }
  };

  return (
    <div className={styles['upbc-card-container']}>
      <div className={styles['upbc-card-image-box']}>
        <Link to={data.path}>
        <img 
          src={getPlaceholderImage(imageType)} 
          alt={data.name} 
          className={styles['upbc-card-image']}
        />
        </Link>
      </div>
      
      <div className={styles['upbc-card-details']}>
        <Link to={data.path}>
        <h4 className={styles['upbc-card-header']}>{data.name}</h4>
        </Link>
        <div className={styles['upbc-card-rating']}>
          <span>{data.rating} ⭐⭐⭐⭐</span>
          <span className={styles['upbc-card-location']}>📍 {data.location}</span>
        </div>
        
        <p className={styles['upbc-card-description']}>{data.details}</p>
        
        <div className={styles['upbc-card-actions']}>
          <button className={styles['upbc-card-view-details']}>
            <Link to={data.path} className={styles['upbc-card-view-link']}>
            View Details
            </Link>
            </button>
          <button className={styles['upbc-card-get-quote']}>Get Quote</button>
        </div>
      </div>
    </div>
  );
};

export default U_PBcategory_Card;
