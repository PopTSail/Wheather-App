import React from 'react'
import s from './Home.module.scss'
import ThisDay from './ThisDay/ThisDay'
import ThisDayInfo from './ThisDayInfo/ThisDayInfo'
import Days from './Days/Days'




export const Home = ({ weather, forecast }) => {
  return (
    <div className={s.home}>
      <div className={s.wrapper}>
        <ThisDay weather={weather} />
        <ThisDayInfo weather={weather} />
      </div>
      <Days forecast={forecast} />
    </div>
  )
}