import './Main.css'
import {steps, actionDescriptions} from '../../../data.js'
import StepsList from '../StepsList/StepsList'
import Button from '../Button/Button'
import { useState } from 'react'

export default function Main(){
    const [contentType, setContent] = useState('')
    
    function handleClick(type) { setContent(type) }

    return (
      <>
        <section id='StepList'>
          <h3>Этапы работ по проекту</h3>
          <ul>
            {/* <StepsList title={steps[0].title} description={steps[0].description}/>
            <StepsList { ...steps[1]} />
            <StepsList { ...steps[2]} />
            <StepsList { ...steps[3]} /> */}

            {steps.map(step => <StepsList key={step.id} {...step} />)}
          </ul>
        </section>
        <section id='Actions'>
            <h3>Действия</h3>
            <Button isActive={contentType === "buy"} onClick={() => handleClick('buy')}>Купить</Button>
            <Button isActive={contentType === "consultation"} onClick={() => handleClick('consultation')}>Консультация</Button>
            <Button isActive={contentType === "review"} onClick={() => handleClick('review')}>Отзыв</Button>
            {!contentType && <p>Нажмите на кнопку</p>}
            {contentType && <p>{actionDescriptions[contentType]}</p>}
        </section>
      </>
    )
}