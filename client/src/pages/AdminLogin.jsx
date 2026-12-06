import { useState } from "react"
import { useNavigate } from "react-router-dom"

const API_URL = import.meta.env.VITE_API_URL

function AdminLogin(){
    const [password, setPassword] = useState("")
    const [email, setEmail] = useState("")
    const [errorMessage, setErrorMessage] = useState("")
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()

    async function handleSubmit(e){
        e.preventDefault()
        if (loading) return
        setErrorMessage("")
        setLoading(true)
        try {
            const response = await fetch(`${API_URL}/api/admin/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email: email.trim(), password })
            })
            const data = await response.json()
            if (!response.ok){
                return setErrorMessage(data.message || "Login failed")
            }
            sessionStorage.setItem("token", data.token)
            navigate("/admin")
        } catch (error) {
            console.error(error)
            setErrorMessage("Server not reachable")
        } finally {
            setPassword("")
            setLoading(false)
        }
    }

    return(
        <form onSubmit={handleSubmit}>
            <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email"
                autoComplete="username"
                maxLength={254}
                required
            />
            <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="password"
                autoComplete="current-password"
                maxLength={128}
                required
            />
            <button type="submit" disabled={loading}>
                {loading ? "Logging in..." : "Log in"}
            </button>
            {errorMessage && <p>{errorMessage}</p>}
        </form>
    )
}

export default AdminLogin