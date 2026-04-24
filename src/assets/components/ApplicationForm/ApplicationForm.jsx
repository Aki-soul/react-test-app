import './ApplicationForm.css'
import { useState } from 'react'

export default function ApplicationForm() {

    const [name, setName] = useState('')
    const [telephone, setTelephone] = useState('')
    const [text, setText] = useState('')
    const [nameHasError, setNameHasError] = useState(false)
    const [telephoneHasError, setTelephoneHasError] = useState(false)
    const [textHasError, setTextHasError] = useState(false)
    

    function handleSubmit(e) {
        e.preventDefault()
        console.log('Заявка отправлена:', { name, telephone, text })
        setName('')
        setTelephone('')
        setText('')
    }

    function handleNameChange(e) {
        setName(e.target.value)
        if (e.target.value.trim() === '' || e.target.value.length < 2) {
            setNameHasError(true)
        }else {
            setNameHasError(false)
        }
    }
    function handleTelephoneChange(e) {
        setTelephone(e.target.value)
        const phoneRegex = /^\+?\d{10,15}$/
        if (!phoneRegex.test(e.target.value)) {
            setTelephoneHasError(true)
        }else {
            setTelephoneHasError(false)
        }
    }
    function handleTextChange(e) {
        setText(e.target.value)
    }


    return (
        <section id="ApplicationForm">
            <h2>Заявка</h2>
            <form action="#" onSubmit={handleSubmit}>
                <label htmlFor="name">Имя</label>
                <input type="text" id="name" name="name" placeholder="Введите ваше имя" required value={name} onChange={handleNameChange} style={{ border: nameHasError ? '1px solid red' : null }} />

                <label htmlFor="telephone">Телефон</label>
                <input type="tel" id="telephone" name="telephone" placeholder="Введите ваш телефон" required value={telephone} onChange={handleTelephoneChange} style={{ border: telephoneHasError ? '1px solid red' : null }} />

                <label htmlFor="text">Комментарий</label>
                <textarea id="text" name="text" placeholder="Введите ваш комментарий" required value={text} onChange={handleTextChange} style={{ border: textHasError ? '1px solid red' : null }}></textarea>

                <button type="submit" disabled={nameHasError || telephoneHasError || textHasError}>Отправить</button>
            </form>
        </section>
    )
}