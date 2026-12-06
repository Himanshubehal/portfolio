import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import ProjectForm from "../components/ProjectForm"

const API_URL = import.meta.env.VITE_API_URL

function AdminDashboard() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [editing, setEditing] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    async function loadProjects() {
      try {
        const res = await fetch(`${API_URL}/api/projects`)
        if (!res.ok) throw new Error()
        const data = await res.json()
        setProjects(data)
      } catch {
        setError("Could not load projects")
      } finally {
        setLoading(false)
      }
    }
    loadProjects()
  }, [])

  function handleLogout() {
    sessionStorage.removeItem("token")
    navigate("/admin/login", { replace: true })
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this project?")) return
    try {
      const res = await fetch(`${API_URL}/api/projects/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${sessionStorage.getItem("token")}` },
      })
      if (res.status === 401) {
        sessionStorage.removeItem("token")
        return navigate("/admin/login", { replace: true })
      }
      if (!res.ok) return alert("Could not delete")
      setProjects(projects.filter((p) => p._id !== id))
      if (editing?._id === id) setEditing(null)
    } catch {
      alert("Server not reachable")
    }
  }

  function handleUpdated(updated) {
    setProjects(projects.map((p) => (p._id === updated._id ? updated : p)))
    setEditing(null)
  }

  if (loading) return <p>Loading...</p>
  if (error) return <p>{error}</p>

  return (
    <main>
      <h1>Dashboard</h1>
      <button type="button" onClick={handleLogout}>Log out</button>

      {editing ? (
        <ProjectForm
          key={editing._id}
          project={editing}
          onSaved={handleUpdated}
          onCancel={() => setEditing(null)}
        />
      ) : (
        <ProjectForm onSaved={(p) => setProjects([p, ...projects])} />
      )}

      {projects.length === 0 && <p>No projects yet</p>}
      <ul>
        {projects.map((p) => (
          <li key={p._id}>
            {p.name}
            <button type="button" onClick={() => setEditing(p)}>Edit</button>
            <button type="button" onClick={() => handleDelete(p._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default AdminDashboard