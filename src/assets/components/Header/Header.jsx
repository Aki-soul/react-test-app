import './Header.css'
import appLogo from '/icons_logo.svg'
import { useState } from 'react'

export default function Header(){
    const [time, setTime] = useState(new Date().toLocaleTimeString())

    setInterval( () => {
        setTime(new Date().toLocaleTimeString())
        console.log('tick')
    }, 1000)

    return (
        <header>
            <div className="logo">
                <img src={appLogo} alt="logo" />
                <h1>Delta Development</h1>
            </div>
            <p>Время сейчас: {time}</p>
        </header>
    )
}