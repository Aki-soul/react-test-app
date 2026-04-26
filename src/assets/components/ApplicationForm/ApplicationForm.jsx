import './ApplicationForm.css'
import { useState , useRef } from 'react'
import Button from "../Button/Button"



function StateVsRef() {

    const input = useRef()
    const [show, setShow] = useState(false)

    function handleKeyDown(event){
        if(event.key === "Enter"){
            setShow(true)
        }
    }
    
    return (
        <div>
            <h3>Input value : {show && input.current.value}</h3>
            <input ref={input} type="text" style={{width: "300px"}} onKeyDown={handleKeyDown} />
        </div>
    )
}



export default function ApplicationForm() {

    const [form, setForm] = useState(
        {
            name: '',
            telephone: '',
            text: '',
            nameHasError: false,
            telHasError: false,
        }
    )

    function handleSubmit(event) {
        event.preventDefault()
        console.log(event)
    }

    function handleNameChange(event) {
        setForm( (prev) =>
            ({   
                ...prev,
                name: event.target.value,
                nameHasError: event.target.value.trim() === ""
            })
        )
    }
    
    function handleTelChange(event) {
        setForm( (prev) =>
            ({   
                ...prev,
                telephone: event.target.value,
                telHasError: event.target.value.trim() === ""
            })
        )
    }

    function handleTextChange(event) {
        setForm( (prev) =>
            ({   
                ...prev,
                text: event.target.value,
            })
        )
    }


    return (
        <section id="ApplicationForm">
            <h2>Заявка</h2>
            <form action="#" onSubmit={handleSubmit}>
                <label htmlFor="name">Имя</label>
                <input type="text" id="name" name="name" placeholder="Введите ваше имя" required value={form.name} onChange={handleNameChange} style={{ border: form.nameHasError ? '1px solid red' : null }} />

                <label htmlFor="telephone">Телефон</label>
                <input type="tel" id="telephone" name="telephone" placeholder="Введите ваш телефон" required value={form.telephone} onChange={handleTelChange} style={{ border: form.telHasError ? '1px solid red' : null }} />

                <label htmlFor="text">Комментарий</label>
                <textarea id="text" name="text" placeholder="Введите ваш комментарий" value={form.text} onChange={handleTextChange}></textarea>

                <Button type="submit" disabled={form.nameHasError || form.telHasError} isActive={!form.nameHasError || !form.telHasError}>Отправить</Button>
            </form>

            <StateVsRef />
        </section>
    )
}