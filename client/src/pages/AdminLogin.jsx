import { useState } from "react"
import { useNavigate } from "react-router-dom"


const API_URL = import.meta.env.VITE_API_URL

function AdminLogin(){
    const [password, setPassword ] = useState("")
    const [ email, setEmail ] = useState("")
    const [ errorMessage, setErrorMessage ] = useState("")
    
    const navigate = useNavigate()

  async  function handleSubmit(e){
        e.preventDefault()
        setErrorMessage("")
        try {
            const response = await fetch(`${API_URL}/api/admin/login`, {
                method: "POST",
                headers: {
                    "Content-Type" : "application/json" 
                },
                body: JSON.stringify({email, password})
            })
            const data = await response.json()
            if(!response.ok){
                return setErrorMessage(data.message)
            }
            localStorage.setItem("token", data.token)
            navigate("/admin")
        } catch (error) {
            console.error(error)
            setErrorMessage("Server not reachable")            
        }
    }

    return(
        <form onSubmit={handleSubmit}>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email"/>
            <input type="password" value={password} placeholder="password" onChange={(e) => setPassword(e.target.value)}/>
            <button>Log in</button>
            {errorMessage && <p>{errorMessage}</p>}
        </form>
    )

}


export default AdminLogin