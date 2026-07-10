import { useState } from "react"

function LoginForm() {
    //state
    const [inputValue, setInputValue] = useState("")
    
    //comportements
    const handleSubmit = (e) => {
        e.preventDefault()
        alert(`Bonjour ${inputValue} `)
        setInputValue("")
    }
    //render
    return(
        <>
            <div>
                <h2>BIENVENU CHEZ NOUS</h2>
                <h3>CONNECTEZ-VOUS</h3>
                <form onSubmit={handleSubmit}>
                    <label htmlFor="inputValue"></label>
                    <input
                        required
                        placeholder="Entrez votre prénom..."
                        name="inputValue"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        />
                    <button>Acceder à mon espace</button>
                </form>
            </div>
        </>
    )
}

export default LoginForm