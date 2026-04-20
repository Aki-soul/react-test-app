import './Main.css'
import {steps, actions} from '../../../data.js'
import StepsList from '../StepsList/StepsList'
import Button from '../Button/Button'
import { useState } from 'react'

export default function Main(){

    const action = "Нажми на кнопку"
    
    function handleClick(type) {
      
    }

    return (
      <>
        <section id='StepList'>
          <h3>Этапы работ по проекту</h3>

          <ul>
            <StepsList title={steps[0].title} description={steps[0].description}/>
            <StepsList { ...steps[1]} />
            <StepsList { ...steps[2]} />
            <StepsList { ...steps[3]} />
          </ul>
        </section>
        <section id='Actions'>
            <h3>Действия</h3>
            <Button onClick={() => handleClick('buy')}>Купить</Button>
            <Button onClick={() => handleClick('consultation')}>Консультация</Button>
            <Button onClick={() => handleClick('review')}>Отзыв</Button>
            <p id='actionTitle'>{action}</p>
        </section>
      </>
    )
}