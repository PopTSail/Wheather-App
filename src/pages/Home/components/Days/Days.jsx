import React from 'react'
import s from './Days.module.scss'
import Card from './Card'

const Days = ({ forecast }) => {
  if (!forecast || !forecast.list) {
    return <div style={{ textAlign: "center" }}>Нет данных прогноза</div>;
  }

  const dailyData = forecast.list.filter((item) =>
    item.dt_txt.includes("12:00:00")
  );

  const days = dailyData.map((day) => {
    const date = new Date(day.dt * 1000);
    return {
      day: date.toLocaleDateString("ru-RU", { weekday: "short" }),
      day_info: date.toLocaleDateString("ru-RU", {
        day: "numeric",
        month: "short",
      }),
      icon_id: day.weather[0].main.toLowerCase(),
      temp_day: Math.round(day.main.temp_max) + "°",
      temp_night: Math.round(day.main.temp_min) + "°",
      info: day.weather[0].description,
    };
  });

  return (
    <>
      <div className={s.days}>
        {days.map((day, i) => (
          <Card key={i} day={day} />
        ))}
      </div>
    </>
  );
};

export default Days