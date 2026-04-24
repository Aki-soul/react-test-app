import './Header.css'
import appLogo from '/icons_logo.svg'
import { useState } from 'react'
import styled from 'styled-components'

const StyledHeader = styled.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    max-width: 100%;   
`

export default function Header(){
    const [time, setTime] = useState(new Date().toLocaleTimeString())

    setInterval( () => {
        setTime(new Date().toLocaleTimeString())
    }, 1000)

    return (
        <StyledHeader>
            <div className="logo">
                <img src={appLogo} alt="logo" />
                <h1>Delta Development</h1>
            </div>
            <p>Время сейчас: {time}</p>
        </StyledHeader>
    )
}