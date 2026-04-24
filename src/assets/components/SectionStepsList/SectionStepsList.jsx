import {steps} from '../../../data.js'
import StepsList from '../StepsList/StepsList.jsx'

export default function SectionStepsList() {
    return (
        <section id='StepList'>
                  <h3>Этапы работ по проекту</h3>
                  <ul>
                    {steps.map(step => <StepsList key={step.id} {...step} />)}
                  </ul>
                </section>
    )
}