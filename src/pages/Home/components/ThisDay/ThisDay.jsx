import React from 'react'
import s from './ThisDay.module.scss'
import GlobalSvgSelector from '../../../../assets/images/icons/global/GlobalSvgSelector'

const ThisDay = ({ weather }) => {
  const temp = Math.round(weather.main.temp);
  const city = weather.name;
  const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const icon = weather.weather[0].main.toLowerCase();

  return (
    <div className={s.this_day}>
        <div className={s.top_block}>
            <div className={s.top_block_wrapper}>
                <div className={s.this_temp}>{temp}°</div>
                <div className={s.this_day_name}>Сегодня</div>
            </div>
            <GlobalSvgSelector id={icon.includes("cloud") ? "mainly_cloudy" : "sun"} />
        </div>
        <div className={s.bottom_block}>
            <div className={s.this_time}>Время: <span>{time}</span></div>
            <div className={s.this_time}>Город: <span>{city}</span></div>
        </div>

    </div>
  )
}

export default ThisDay