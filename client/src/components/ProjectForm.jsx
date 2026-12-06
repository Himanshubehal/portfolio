import { useState } from "react"
import { useNavigate } from "react-router-dom"

const API_URL = import.meta.env.VITE_API_URL
const empty = { name: "", description: "", stack: "", live: "", github: "" }

function toForm(p) {
  return {
    name: p.name || "",
    description: p.description || "",
    stack: (p.stack || []).join(", "),
    live: p.live || "",
    github: p.github || "",
  }
}

function ProjectForm({ project, onSaved, onCancel }) {
  const [form, setForm] = useState(project ? toForm(project) : empty)
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)
  const navigate = useNavigate()
  const isEdit = Boolean(project)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (saving) return
    setError("")
    setSaving(true)
    try {
      const url = isEdit
        ? `${API_URL}/api/projects/${project._id}`
        : `${API_URL}/api/projects`
      const res = await fetch(url, {
        method: isEdit ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${sessionStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          name: form.name.trim(),
          description: form.description.trim(),
          stack: form.stack.split(",").map((s) => s.trim()).filter(Boolean),
          live: form.live.trim(),
          github: form.github.trim(),
        }),
      })
      if (res.status === 401) {
        sessionStorage.removeItem("token")
        return navigate("/admin/login", { replace: true })
      }
      const data = await res.json()
      if (!res.ok) return setError(data.message || "Could not save")
      onSaved(data)
      if (!isEdit) setForm(empty)
    } catch {
      setError("Server not reachable")
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>{isEdit ? "Edit project" : "Add project"}</h2>
      <input name="name" value={form.name} onChange={handleChange} placeholder="Name" maxLength={100} required />
      <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" maxLength={1000} required />
      <input name="stack" value={form.stack} onChange={handleChange} placeholder="Stack (comma separated)" required />
      <input name="live" type="url" value={form.live} onChange={handleChange} placeholder="Live link (https://...)" maxLength={300} required />
      <input name="github" type="url" value={form.github} onChange={handleChange} placeholder="GitHub link (https://...)" maxLength={300} required />
      <button type="submit" disabled={saving}>
        {saving ? "Saving..." : isEdit ? "Save changes" : "Add project"}
      </button>
      {isEdit && <button type="button" onClick={onCancel}>Cancel</button>}
      {error && <p>{error}</p>}
    </form>
  )
}

export default ProjectForm