import './Header.css'
import appLogo from '/icons_logo.svg'


export default function Header(){
    return (
        <header>
            <div className="logo">
                <img src={appLogo} alt="logo" />
                <h1>Delta Development</h1>
            </div>
            <p>Время сейчас: {new Date().toLocaleTimeString()}</p>
        </header>
    )
}