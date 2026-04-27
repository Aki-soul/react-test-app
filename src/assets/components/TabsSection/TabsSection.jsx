import './TabsSection.css'
import Button from "../Button/Button"

export default function TabsSection( {active, onChange} ) {

    return (
        <section id="TabsSection">
            <h2>Навигация</h2>
            <div className="tabs">
                <Button isActive={active === "home"} onClick={() => onChange('home')}>Главная</Button>
                <Button isActive={active === "applicationForm"} onClick={() => onChange('applicationForm')}>Заявка</Button>
                <Button isActive={active === "effects"} onClick={() => onChange('effects')}>Эффекты</Button>
            </div>
        </section>
    )
}