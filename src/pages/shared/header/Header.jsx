import s from './Header.module.scss'
import GlobalSvgSelector from '../../../assets/images/icons/global/GlobalSvgSelector'
import { useTheme } from '../../../hooks/useTheme'

const Header = ({ setCity }) => {
    const theme = useTheme()

    function changeTheme() {
        theme.changeTheme(theme.theme === 'light' ? 'dark' : 'light')
    }
    

  return (
    <header className={s.header}>
        <div className={s.wrapper}>
            <div className={s.logo}>
                <GlobalSvgSelector id='header-logo' />
            </div>
            <div className={s.title}>React weather</div>
        </div>
        <div className={s.wrapper}>
            <div className={s.change_theme} onClick={changeTheme}>
                <GlobalSvgSelector id='change-theme' />
            </div>
            <input
                className={s.input} type="text" placeholder='Введите город...'
                onKeyDown={(e) => {
                    if (e.key === "Enter") setCity(e.target.value);
                }}
            />
        </div>
    </header>
  )
}

export default Header