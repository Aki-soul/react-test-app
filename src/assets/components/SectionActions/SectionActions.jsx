import Button from "../Button/Button"
import {actionDescriptions} from '../../../data'
import { useState } from 'react'
import './SectionActions.css'



export default function SectionActions() {
    const [contentType, setContent] = useState('')
        
    function handleClick(type) { setContent(type) }

    return (
        <section id='Actions'>
                    <h3>Действия</h3>
                    <Button isActive={contentType === "buy"} onClick={() => handleClick('buy')}>Купить</Button>
                    <Button isActive={contentType === "consultation"} onClick={() => handleClick('consultation')}>Консультация</Button>
                    <Button isActive={contentType === "review"} onClick={() => handleClick('review')}>Отзыв</Button>
                    {!contentType && <p>Нажмите на кнопку</p>}
                    {contentType && <p>{actionDescriptions[contentType]}</p>}
                </section>
    )
}