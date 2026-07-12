import { useState } from "react"
import { useNavigate } from "react-router-dom";    

function LoginForm() {
    //state
    const [username, setUsername] = useState("")

    const navigate = useNavigate();

    
    //comportements
    const handleSubmit = (e) => {
        e.preventDefault()

        navigate(`/order/${username}`);
    }

    const handleChange = (e) => setUsername(e.target.value);


    //render
    return(
        <>
            <div>
                <h2>BIENVENU CHEZ NOUS</h2>
                <h3>CONNECTEZ-VOUS</h3>
                <form onSubmit={handleSubmit}>
                    <label htmlFor="username"></label>
                    <input
                        required
                        placeholder="Entrez votre prénom..."
                        name="username"
                        value={username}
                        onChange={handleChange}
                        />
                    <button>Acceder à mon espace</button>
                </form>
            </div>
        </>
    )
}

export default LoginForm