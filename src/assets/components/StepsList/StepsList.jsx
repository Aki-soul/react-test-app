import './StepsList.css'

export default function StepsList({title, description}) {
    return (
            <li>
              <p><strong>{title}</strong>{description}</p>
            </li>
    )
}