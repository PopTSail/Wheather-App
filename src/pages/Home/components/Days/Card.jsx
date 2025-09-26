import React from 'react'
import s from './Days.module.scss'
import GlobalSvgSelector from '../../../../assets/images/icons/global/GlobalSvgSelector'

const Card = ({ day: dayData }) => {
  const { day, day_info, icon_id, temp_day, info } = dayData;

  
  const mapIcon = (id) => {
    if (id.includes("cloud")) return "mainly_cloudy";
    if (id.includes("rain")) return "rain";
    if (id.includes("clear")) return "sun";
    return "sun"; 
  };

  return (
    <div className={s.card}>
      <div className={s.day}>{day}</div>
      <div className={s.day_info}>{day_info}</div>
      <div className={s.img}>
        <GlobalSvgSelector id={mapIcon(icon_id)} />
      </div>
      <div className={s.temp_day}>{temp_day}</div>
      <div className={s.info}>{info}</div>
    </div>
  );
};

export default Card