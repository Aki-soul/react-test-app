import Button from '../Button/Button'
import Modal from '../Modal/Modal'
import classe from './SectionEffect.module.css'
import { useState, useEffect, useCallback } from 'react'
import useInput from '../../hooks/useInput'

export default function SectionEffect(){

    const [isModalOpen, setIsModalOpen] = useState(false)
    const [loading, setLoading] = useState(false)
    const [users, setUsers] = useState([])

    const fetchUsers = useCallback(async () => {
        setLoading(true)
        const response = await fetch("https://jsonplaceholder.typicode.com/users")
        const users = await response.json()
        setUsers(users)
        setLoading(false)
    }, [])

    useEffect(() => {
        fetchUsers()
    }, [fetchUsers])


    return (
        <section id="Effect">
            <h3>Effect section</h3>
            <Button onClick={() => setIsModalOpen(true)}>Открыть информацию</Button>
            <div className="modal">
                <Modal open={isModalOpen}>
                    <h3>Hello from Modal</h3>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores debitis unde autem, quos assumenda quaerat, sapiente accusamus reiciendis aperiam laborum obcaecati iste nobis? Magnam, unde ipsa! Repellendus expedita commodi minus.</p>
                    <Button onClick={() => setIsModalOpen(false)}>Close</Button>
                </Modal>
            </div>

            {loading ? <p>Loading...</p> :
            <>      
                <input type="text" className='search' { ...useInput } />
                <ul>
                    {users
                    .filter(user => user.name.toLowerCase().includes(useInput.value.toLowerCase()))
                    .map(user => 
                    <li key={user.id} className={`${classe.li}`}>{user.name}</li>
                    )}
                </ul>
            </> 
                
            }
        </section>
    )
}