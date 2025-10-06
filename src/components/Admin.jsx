import { useEffect, useState } from "react";
import { useAuth } from "./AuthContext";
const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export default function Admin() {
  const { user } = useAuth();
  const isAdmin = user && user.email === "nivi422@gmail.com";

  const [tab, setTab] = useState("projects");
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({});

  useEffect(() => { if (isAdmin) fetchData(); }, [isAdmin]);

  async function fetchData() {
    setLoading(true);
    try {
      const t = localStorage.getItem("token");
      const h = { "Content-Type": "application/json", ...(t && { Authorization: `Bearer ${t}` }) };
      const [p, s, c] = await Promise.all([
        fetch(`${API_BASE}/api/projects`, { headers: h }),
        fetch(`${API_BASE}/api/skills`, { headers: h }),
        fetch(`${API_BASE}/api/contacts`, { headers: h })
      ]);
      const [pd, sd, cd] = await Promise.all([p.json(), s.json(), c.json()]);
      setProjects(Array.isArray(pd) ? pd : []);
      setSkills(Array.isArray(sd) ? sd : []);
      setContacts(Array.isArray(cd) ? cd : []);
    } catch (_) {
      setProjects([]); setSkills([]); setContacts([]);
    }
    setLoading(false);
  }

  function onEdit(item, type) {
    const n = { ...item }; if (!n._id && n.id) n._id = n.id;
    setEditing({ ...n, type, isNew: false });
    setForm(n);
  }

  async function onSave() {
    try {
      const t = localStorage.getItem("token");
      const h = { "Content-Type": "application/json", ...(t && { Authorization: `Bearer ${t}` }) };
      const isNew = editing.isNew;
      const type = editing.type;
      const id = editing._id || editing.id;
      let url = "", method = isNew ? "POST" : "PUT";
      if (isNew) {
        url = type === "project" ? `${API_BASE}/api/projects` : type === "skill" ? `${API_BASE}/api/skills` : `${API_BASE}/api/contacts`;
      } else {
        if (!id) return alert("Missing id");
        url = type === "project" ? `${API_BASE}/api/projects/${id}` : type === "skill" ? `${API_BASE}/api/skills/${id}` : `${API_BASE}/api/contacts/${id}`;
      }
      const r = await fetch(url, { method, headers: h, body: JSON.stringify(form) });
      if (r.ok) { alert(isNew ? "Created" : "Updated"); setEditing(null); fetchData(); }
      else { const e = await r.json().catch(()=>({})); alert(`Error ${isNew?"creating":"updating"} ${type}: ${e.error||r.statusText}`); }
    } catch (_) { alert("Save error"); }
  }

  async function onDelete(id, type) {
    if (!confirm("Delete this item?")) return;
    try {
      const t = localStorage.getItem("token");
      const h = { "Content-Type": "application/json", ...(t && { Authorization: `Bearer ${t}` }) };
      const u = type === "project" ? `${API_BASE}/api/projects/${id}` : type === "skill" ? `${API_BASE}/api/skills/${id}` : `${API_BASE}/api/contacts/${id}`;
      const r = await fetch(u, { method: "DELETE", headers: h });
      if (r.ok) { alert("Deleted"); fetchData(); }
      else { const e = await r.json().catch(()=>({})); alert(`Error deleting ${type}: ${e.error||r.statusText}`); }
    } catch (_) { alert("Delete error"); }
  }

  function onAdd(type) {
    const n = type === "project"
      ? { title: "", description: "", github: "", imageUrl: "" }
      : type === "skill"
      ? { name: "", level: "Beginner", category: "Programming" }
      : { name: "", email: "", message: "" };
    setEditing({ ...n, type, isNew: true });
    setForm(n);
  }

  if (!isAdmin) return (
    <div className="admin-panel"><div className="admin-content"><h2>Access Denied</h2><p>Admin email allowed: nivi422@gmail.com</p></div></div>
  );

  if (loading) return (
    <div className="admin-panel"><div className="admin-content"><h2>Loading...</h2></div></div>
  );

  return (
    <div className="admin-panel">
      <div className="admin-content">
        <div className="admin-tabs">
          <button className={`admin-tab ${tab === "projects" ? "active" : ""}`} onClick={()=>setTab("projects")}>Projects</button>
          <button className={`admin-tab ${tab === "skills" ? "active" : ""}`} onClick={()=>setTab("skills")}>Skills</button>
          <button className={`admin-tab ${tab === "contacts" ? "active" : ""}`} onClick={()=>setTab("contacts")}>Contacts</button>
        </div>

        {editing && (
          <div className="edit-form">
            <h3>{editing.isNew ? "Add New" : "Edit"} {editing.type}</h3>
            <form onSubmit={(e)=>{e.preventDefault(); onSave();}}>
              {editing.type === "project" ? (
                <>
                  <div className="form-group"><label>Title:</label><input name="title" value={form.title||""} onChange={(e)=>setForm({...form,[e.target.name]:e.target.value})} required /></div>
                  <div className="form-group"><label>Description:</label><textarea name="description" value={form.description||""} onChange={(e)=>setForm({...form,[e.target.name]:e.target.value})} required /></div>
                  <div className="form-group"><label>GitHub URL:</label><input type="url" name="github" value={form.github||""} onChange={(e)=>setForm({...form,[e.target.name]:e.target.value})} /></div>
                  <div className="form-group"><label>Image URL:</label><input type="url" name="imageUrl" value={form.imageUrl||""} onChange={(e)=>setForm({...form,[e.target.name]:e.target.value})} /></div>
                </>
              ) : editing.type === "skill" ? (
                <>
                  <div className="form-group"><label>Name:</label><input name="name" value={form.name||""} onChange={(e)=>setForm({...form,[e.target.name]:e.target.value})} required /></div>
                  <div className="form-group"><label>Level:</label><select name="level" value={form.level||""} onChange={(e)=>setForm({...form,[e.target.name]:e.target.value})}>
                    <option>Beginner</option><option>Intermediate</option><option>Advanced</option><option>Expert</option>
                  </select></div>
                  <div className="form-group"><label>Category:</label><select name="category" value={form.category||""} onChange={(e)=>setForm({...form,[e.target.name]:e.target.value})}>
                    <option>Programming</option><option>Web Development</option><option>Databases</option><option>Tools</option><option>Soft Skills</option>
                  </select></div>
                </>
              ) : (
                <>
                  <div className="form-group"><label>Name:</label><input name="name" value={form.name||""} onChange={(e)=>setForm({...form,[e.target.name]:e.target.value})} required /></div>
                  <div className="form-group"><label>Email:</label><input type="email" name="email" value={form.email||""} onChange={(e)=>setForm({...form,[e.target.name]:e.target.value})} required /></div>
                  <div className="form-group"><label>Message:</label><textarea name="message" value={form.message||""} onChange={(e)=>setForm({...form,[e.target.name]:e.target.value})} required /></div>
                </>
              )}
              <div className="form-actions"><button type="submit" className="btn-save">Save</button><button type="button" className="btn-cancel" onClick={()=>setEditing(null)}>Cancel</button></div>
            </form>
          </div>
        )}

        <div className="admin-section">
          <div className="section-header" style={{ display: "flex", gap: 12 }}>
            <h3>{tab === "projects" ? "Projects" : tab === "skills" ? "Skills" : "Contacts"}</h3>
            <button onClick={()=>onAdd(tab==="projects"?"project":tab==="skills"?"skill":"contact")} style={{ padding: "0.6rem 1.2rem" }}> Add New</button>
            <button onClick={fetchData} style={{ padding: "0.6rem 1.2rem" }}>Refresh</button>
          </div>

          <div className="admin-list">
            {tab === "projects" ? (
              projects.map(p => (
                <div key={p._id} className="admin-item">
                  <div className="item-info"><h4>{p.title}</h4><p>{p.description}</p></div>
                  <div className="item-actions"><button onClick={()=>onEdit(p, "project")} className="btn-edit">Edit</button><button onClick={()=>onDelete(p._id, "project")} className="btn-delete">Delete</button></div>
                </div>
              ))
            ) : tab === "skills" ? (
              skills.map(s => (
                <div key={s._id} className="admin-item">
                  <div className="item-info"><h4>{s.name}</h4><p>{s.category} - {s.level}</p></div>
                  <div className="item-actions"><button onClick={()=>onEdit(s, "skill")} className="btn-edit">Edit</button><button onClick={()=>onDelete(s._id, "skill")} className="btn-delete">Delete</button></div>
                </div>
              ))
            ) : (
              contacts.map(c => (
                <div key={c._id || c.id} className="admin-item">
                  <div className="item-info"><h4>{c.name}</h4><p>{c.email}</p><p style={{color:'#555'}}>{c.message}</p></div>
                  <div className="item-actions"><button onClick={()=>onEdit(c, "contact")} className="btn-edit">Edit</button><button onClick={()=>onDelete(c._id || c.id, "contact")} className="btn-delete">Delete</button></div>
                </div>
              ))
            )}

            {((tab==="projects" && projects.length===0) || (tab==="skills" && skills.length===0) || (tab==="contacts" && contacts.length===0)) && (
              <div style={{ textAlign:"center", padding:40, color:'#666', fontStyle:'italic' }}>
                No {tab} found. Click "Add New" to create your first {tab==="projects"?"project":tab==="skills"?"skill":"contact"}.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
