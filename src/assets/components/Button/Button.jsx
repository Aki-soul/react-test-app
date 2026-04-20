import './Button.css'

export default function Button({ children, onClick, status }) {
    return <button onClick={onClick} onDoubleClick={() => console.log("dbl")}>{children}</button>
}