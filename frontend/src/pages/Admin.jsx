import { useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL } from '../config';
import { IconMail, IconDatabase, IconRocket } from '../components/Icons';
import BackgroundCanvas from '../components/BackgroundCanvas';

function getDefaultFeatures(title = '') {
  const t = title.toLowerCase();
  if (t.includes('interview')) {
    return [
      'AI mock interviews with real-time feedback',
      'Resume analysis with ATS-style scoring',
      'JWT auth with protected routes',
      'Personalized improvement report',
    ];
  }
  if (t.includes('indiahomes') || t.includes('indiahouse')) {
    return [
      'JWT auth + Google OAuth login',
      'Multi-image property uploads (Multer)',
      'Dynamic multi-parameter property search',
      'Transactional emails via Nodemailer',
    ];
  }
  if (t.includes('urbannest')) {
    return [
      'Real-time 1-to-1 chat via Socket.IO',
      'Live typing indicators & instant alerts',
      'Multi-role JWT & RBAC (Admin/Agent/User)',
      'Dual-MongoDB auth & app architecture',
    ];
  }
  if (t.includes('e-commerce') || t.includes('ecommerce')) {
    return [
      'Responsive product showcase & grid layout',
      'Category navigation & interactive UI',
      'Clean modern CSS3 styling & hover states',
      'Mobile-friendly layout across screen sizes',
    ];
  }
  if (t.includes('temperature')) {
    return [
      'Instant Celsius, Fahrenheit & Kelvin conversion',
      'Real-time dynamic UI updates on input',
      'Input validation & clear reset controls',
      'Lightweight, zero-dependency Vanilla JS',
    ];
  }
  if (t.includes('mack') || t.includes('ev')) {
    return [
      'Sleek EV conversion landing page UI',
      'Performance & sustainability highlight sections',
      'Custom CSS3 animations & responsive design',
      'Clean typography & call-to-action layout',
    ];
  }
  return [];
}

function FeaturesEditor({ features, onChange }) {
  const list = Array.isArray(features) ? features : [];
  return (
    <div className="form-group">
      <label className="form-label">Key Features</label>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {list.map((feat, idx) => (
          <div key={idx} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <input
              className="form-input"
              value={feat}
              onChange={(e) => {
                const updated = [...list];
                updated[idx] = e.target.value;
                onChange(updated);
              }}
              placeholder={`Feature point ${idx + 1}...`}
              style={{ flex: 1 }}
            />
            <button
              type="button"
              onClick={() => onChange(list.filter((_, i) => i !== idx))}
              aria-label="Remove feature line"
              style={{
                background: 'transparent',
                border: '1px solid rgba(255,80,80,0.4)',
                color: '#ff5050',
                borderRadius: '8px',
                padding: '10px 14px',
                cursor: 'pointer',
              }}
            >
              ✕
            </button>
          </div>
        ))}
        <div>
          <button
            type="button"
            onClick={() => onChange([...list, ''])}
            className="btn-sm outline"
          >
            + Add Line
          </button>
        </div>
      </div>
    </div>
  );
}

function Admin({ showToast }) {
  const [token, setToken] = useState(localStorage.getItem('adminToken'));
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [otpStep, setOtpStep] = useState(false);
  const [otpToken, setOtpToken] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('messages'); // 'messages' | 'projects'
  
  const [messages, setMessages] = useState([]);
  const [projects, setProjects] = useState([]);
  const [settings, setSettings] = useState(null);

  // Add/Edit Project Form State
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProjectId, setEditingProjectId] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [newProject, setNewProject] = useState({
    title: '', description: '', gradient: '', stack: '', features: [], liveUrl: '', githubUrl: '', order: 0
  });

  // Add/Edit Mini Project Form State
  const [showMiniForm, setShowMiniForm] = useState(false);
  const [editingMiniIndex, setEditingMiniIndex] = useState(null);
  const [miniImageFile, setMiniImageFile] = useState(null);
  const [miniForm, setMiniForm] = useState({
    title: '', desc: '', bgGradient: 'linear-gradient(135deg, #1f1c2c, #928DAB)', tags: '', features: [], liveUrl: '', githubUrl: '', imageUrl: '', order: 0
  });

  // Drag & Drop Reorder State
  const [dragProjectIdx, setDragProjectIdx] = useState(null);
  const [dragOverProjectIdx, setDragOverProjectIdx] = useState(null);
  const [dragMiniIdx, setDragMiniIdx] = useState(null);
  const [dragOverMiniIdx, setDragOverMiniIdx] = useState(null);

  useEffect(() => {
    if (token) {
      fetchData();
    }
  }, [token, activeTab]);

  useEffect(() => {
    if (token) {
      axios.get(`${API_URL}/settings`)
        .then(res => setSettings(res.data.data || null))
        .catch(() => {});
      axios.get(`${API_URL}/projects`)
        .then(res => setProjects(res.data.data || []))
        .catch(() => {});
    }
  }, [token]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post(`${API_URL}/auth/login`, { password }, { timeout: 20000 });
      if (res.data.success && res.data.requiresOtp && res.data.otpToken) {
        setOtpToken(res.data.otpToken);
        setOtpStep(true);
        setOtp('');
        showToast(res.data.message || 'OTP sent to your email!', 'success');
      } else if (res.data.success && res.data.token) {
        setToken(res.data.token);
        localStorage.setItem('adminToken', res.data.token);
        showToast('Login successful!', 'success');
      }
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Login failed';
      showToast(errorMsg, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post(`${API_URL}/auth/verify-otp`, { otpToken, otp });
      if (res.data.success && res.data.token) {
        setToken(res.data.token);
        localStorage.setItem('adminToken', res.data.token);
        setOtpStep(false);
        setOtpToken('');
        setOtp('');
        setPassword('');
        showToast('Login successful!', 'success');
      }
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'OTP verification failed';
      showToast(errorMsg, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setToken(null);
    localStorage.removeItem('adminToken');
    setMessages([]);
    setProjects([]);
    setSettings(null);
    showToast('Logged out.', 'success');
  };

  const handleAddProject = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('title', newProject.title);
      formData.append('description', newProject.description);
      formData.append('gradient', newProject.gradient);
      formData.append('stack', newProject.stack);
      const featuresArr = (Array.isArray(newProject.features) ? newProject.features : []).map(f => f.trim()).filter(Boolean);
      formData.append('features', JSON.stringify(featuresArr));
      formData.append('order', newProject.order);
      if (newProject.liveUrl) formData.append('liveUrl', newProject.liveUrl);
      if (newProject.githubUrl) formData.append('githubUrl', newProject.githubUrl);
      if (imageFile) formData.append('image', imageFile);

      if (editingProjectId) {
        const res = await axios.put(`${API_URL}/projects/${editingProjectId}`, formData, {
          headers: { 
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data'
          }
        });
        if (res.data.success) {
          showToast('Project updated successfully!', 'success');
          setProjects(projects.map(p => p._id === editingProjectId ? res.data.data : p).sort((a,b) => a.order - b.order));
        }
      } else {
        const res = await axios.post(`${API_URL}/projects`, formData, {
          headers: { 
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data'
          }
        });
        if (res.data.success) {
          showToast('Project added successfully!', 'success');
          setProjects([...projects, res.data.data].sort((a,b) => a.order - b.order));
        }
      }

      setShowAddForm(false);
      setEditingProjectId(null);
      setImageFile(null);
      setNewProject({ title: '', description: '', gradient: '', stack: '', features: [], liveUrl: '', githubUrl: '', order: 0 });
    } catch (err) {
      console.error(err);
      const errorMsg = err.response?.data?.message || err.response?.data?.errors?.[0]?.msg || 'Failed to save project';
      showToast(errorMsg, 'error');
    } finally {
      setLoading(false);
    }
  };

  const startEditing = (project) => {
    setEditingProjectId(project._id);
    setImageFile(null);
    const existingFeatures = Array.isArray(project.features) && project.features.length > 0
      ? project.features
      : getDefaultFeatures(project.title);
    setNewProject({
      ...project,
      stack: project.stack.join(', '),
      features: existingFeatures,
      liveUrl: project.liveUrl || '',
      githubUrl: project.githubUrl || '',
    });
    setShowAddForm(true);
  };
  
  const cancelForm = () => {
    setShowAddForm(false);
    setEditingProjectId(null);
    setImageFile(null);
    setNewProject({ title: '', description: '', gradient: '', stack: '', features: [], liveUrl: '', githubUrl: '', order: 0 });
  };

  const deleteProject = async (id) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;
    try {
      const res = await axios.delete(`${API_URL}/projects/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.data.success) {
        setProjects(projects.filter(p => p._id !== id));
        showToast('Project deleted', 'success');
      }
    } catch (err) {
      showToast('Failed to delete project', 'error');
    }
  };

  const resetMiniForm = () => {
    setShowMiniForm(false);
    setEditingMiniIndex(null);
    setMiniImageFile(null);
    setMiniForm({
      title: '', desc: '', bgGradient: 'linear-gradient(135deg, #1f1c2c, #928DAB)', tags: '', features: [], liveUrl: '', githubUrl: '', imageUrl: '', order: 0
    });
  };

  const startEditingMini = (mp, index) => {
    setEditingMiniIndex(index);
    setMiniImageFile(null);
    const existingFeatures = Array.isArray(mp.features) && mp.features.length > 0
      ? mp.features
      : getDefaultFeatures(mp.title);
    setMiniForm({
      title: mp.title || '',
      desc: mp.desc || '',
      bgGradient: mp.bgGradient || 'linear-gradient(135deg, #1f1c2c, #928DAB)',
      tags: Array.isArray(mp.tags) ? mp.tags.join(', ') : '',
      features: existingFeatures,
      liveUrl: mp.liveUrl || '',
      githubUrl: mp.githubUrl || '',
      imageUrl: mp.imageUrl || '',
      order: mp.order || 0,
    });
    setShowMiniForm(true);
  };

  const saveMiniProjectsList = async (updatedList, fileIndex = null, file = null, successMsg = 'Mini projects updated!') => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('miniProjects', JSON.stringify(updatedList));
      if (file && fileIndex !== null) {
        formData.append(`miniProjectImage_${fileIndex}`, file);
      }
      const res = await axios.put(`${API_URL}/settings`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
      });
      if (res.data.success) {
        setSettings(res.data.data);
        showToast(successMsg, 'success');
        return true;
      }
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to save mini project', 'error');
    } finally {
      setLoading(false);
    }
    return false;
  };

  const handleSaveMiniProject = async (e) => {
    e.preventDefault();
    const current = [...(settings?.miniProjects || [])];
    const item = {
      title: miniForm.title.trim(),
      desc: miniForm.desc.trim(),
      bgGradient: miniForm.bgGradient.trim() || 'linear-gradient(135deg, #1f1c2c, #928DAB)',
      tags: miniForm.tags.split(',').map((t) => t.trim()).filter(Boolean),
      features: (Array.isArray(miniForm.features) ? miniForm.features : []).map((f) => f.trim()).filter(Boolean),
      liveUrl: miniForm.liveUrl.trim(),
      githubUrl: miniForm.githubUrl.trim(),
      imageUrl: miniForm.imageUrl || '',
      order: Number(miniForm.order) || 0,
    };

    let targetIndex;
    if (editingMiniIndex !== null) {
      targetIndex = editingMiniIndex;
      current[editingMiniIndex] = { ...current[editingMiniIndex], ...item };
    } else {
      targetIndex = current.length;
      current.push(item);
    }

    const ok = await saveMiniProjectsList(
      current,
      targetIndex,
      miniImageFile,
      editingMiniIndex !== null ? 'Mini project updated!' : 'Mini project added!'
    );
    if (ok) resetMiniForm();
  };

  const deleteMiniProject = async (index) => {
    if (!window.confirm('Are you sure you want to delete this mini project?')) return;
    const updated = (settings?.miniProjects || []).filter((_, idx) => idx !== index);
    await saveMiniProjectsList(updated, null, null, 'Mini project deleted');
  };

  const handleProjectDrop = async (dropIdx) => {
    if (dragProjectIdx === null || dragProjectIdx === dropIdx) {
      setDragProjectIdx(null);
      setDragOverProjectIdx(null);
      return;
    }
    const prev = [...projects];
    const reordered = [...projects];
    const [moved] = reordered.splice(dragProjectIdx, 1);
    reordered.splice(dropIdx, 0, moved);
    const withOrder = reordered.map((p, idx) => ({ ...p, order: idx }));

    setProjects(withOrder);
    setDragProjectIdx(null);
    setDragOverProjectIdx(null);

    try {
      const res = await axios.patch(
        `${API_URL}/projects/reorder`,
        { orderedIds: withOrder.map((p) => p._id) },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.data.success) {
        setProjects(res.data.data);
        showToast('Project order updated!', 'success');
      }
    } catch (err) {
      if (err.response?.status === 404) {
        try {
          await Promise.all(
            withOrder.map((p) => {
              const fd = new FormData();
              fd.append('title', p.title);
              fd.append('description', p.description);
              fd.append('gradient', p.gradient);
              fd.append('stack', Array.isArray(p.stack) ? p.stack.join(', ') : p.stack);
              fd.append('features', JSON.stringify(p.features || []));
              fd.append('order', p.order);
              if (p.liveUrl) fd.append('liveUrl', p.liveUrl);
              if (p.githubUrl) fd.append('githubUrl', p.githubUrl);
              return axios.put(`${API_URL}/projects/${p._id}`, fd, {
                headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' },
              });
            })
          );
          showToast('Project order updated!', 'success');
          return;
        } catch {
          // fall through to revert
        }
      }
      setProjects(prev);
      showToast('Failed to update project order', 'error');
    }
  };

  const handleMiniDrop = async (dropIdx) => {
    if (dragMiniIdx === null || dragMiniIdx === dropIdx) {
      setDragMiniIdx(null);
      setDragOverMiniIdx(null);
      return;
    }
    const list = [...(settings?.miniProjects || [])];
    const [moved] = list.splice(dragMiniIdx, 1);
    list.splice(dropIdx, 0, moved);
    const withOrder = list.map((mp, idx) => ({ ...mp, order: idx }));

    setDragMiniIdx(null);
    setDragOverMiniIdx(null);
    await saveMiniProjectsList(withOrder, null, null, 'Mini project order updated!');
  };

  const fetchData = async () => {
    try {
      if (activeTab === 'messages') {
        const res = await axios.get(`${API_URL}/contact`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setMessages(res.data.data || []);
      } else if (activeTab === 'projects') {
        const res = await axios.get(`${API_URL}/projects`);
        setProjects(res.data.data || []);
      }
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) {
        handleLogout();
        showToast('Session expired. Please login again.', 'error');
      } else {
        showToast('Failed to fetch data.', 'error');
      }
    }
  };

  const toggleMaintenance = async () => {
    if (!settings) return;
    const newMode = !settings.maintenanceMode;
    setSettings({ ...settings, maintenanceMode: newMode });
    
    try {
      const formData = new FormData();
      formData.append('maintenanceMode', newMode);
      
      const res = await axios.put(`${API_URL}/settings`, formData, {
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' }
      });
      if (res.data.success) {
        showToast(newMode ? 'Maintenance Mode ON' : 'Maintenance Mode OFF', 'success');
      }
    } catch (err) {
      setSettings({ ...settings, maintenanceMode: !newMode }); // revert
      showToast('Failed to toggle maintenance mode', 'error');
    }
  };

  if (!token) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
        <BackgroundCanvas />
        <div className="contact-inner" style={{ width: '100%', maxWidth: '400px', zIndex: 10 }}>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: '24px', marginBottom: '24px', textAlign: 'center' }}>
            {otpStep ? 'Verify Email OTP' : 'Admin Login'}
          </h2>
          {!otpStep ? (
            <form className="contact-form" onSubmit={handleLogin} style={{ marginTop: '0' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="admin-password">Secure Password</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="admin-password"
                    className="form-input"
                    placeholder="Enter admin password..."
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ paddingRight: '44px' }}
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    style={{
                      position: 'absolute',
                      right: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      color: 'var(--text-muted)',
                      cursor: 'pointer',
                      padding: '4px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {showPassword ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                        <line x1="1" y1="1" x2="23" y2="23" />
                      </svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
              <button
                type="submit"
                className="btn-primary contact-submit"
                disabled={loading || !password}
              >
                {loading ? 'Sending OTP...' : 'Continue with OTP →'}
              </button>
            </form>
          ) : (
            <form className="contact-form" onSubmit={handleVerifyOtp} style={{ marginTop: '0' }}>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '16px', textAlign: 'center' }}>
                Enter the 6-digit OTP sent to your registered admin email.
              </p>
              <div className="form-group">
                <label className="form-label" htmlFor="admin-otp">6-Digit OTP</label>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  id="admin-otp"
                  className="form-input"
                  placeholder="Enter 6-digit OTP..."
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  style={{ textAlign: 'center', letterSpacing: '6px', fontSize: '18px' }}
                  autoFocus
                />
              </div>
              <button
                type="submit"
                className="btn-primary contact-submit"
                disabled={loading || otp.length !== 6}
              >
                {loading ? 'Verifying...' : 'Verify & Login →'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setOtpStep(false);
                  setOtpToken('');
                  setOtp('');
                }}
                className="btn-sm outline"
                style={{ width: '100%', marginTop: '12px' }}
              >
                ← Back to Password
              </button>
            </form>
          )}
          <a href="/" style={{ display: 'block', textAlign: 'center', marginTop: '24px', color: 'var(--text-muted)', fontSize: '13px', textDecoration: 'none' }}>
            ← Back to Portfolio
          </a>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', paddingTop: '80px', paddingBottom: '80px', position: 'relative' }}>
      <BackgroundCanvas />
      
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 10 }}>
        
        {/* Admin Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
          <div>
            <div className="section-tag" style={{ margin: '0 0 12px 0' }}>Dashboard</div>
            <h1 className="section-title" style={{ margin: '0', fontSize: '32px' }}>Admin <span className="hl">Panel</span></h1>
          </div>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            {settings && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(0,0,0,0.3)', padding: '6px 12px', borderRadius: '100px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <span style={{ fontSize: '13px', color: settings.maintenanceMode ? 'var(--accent)' : 'var(--text-muted)' }}>Maintenance</span>
                <div 
                  onClick={toggleMaintenance}
                  style={{ width: '40px', height: '22px', background: settings.maintenanceMode ? 'var(--accent)' : 'rgba(255,255,255,0.1)', borderRadius: '20px', position: 'relative', cursor: 'pointer', transition: 'background 0.3s ease' }}
                >
                  <div style={{ width: '18px', height: '18px', background: '#fff', borderRadius: '50%', position: 'absolute', top: '2px', left: settings.maintenanceMode ? '20px' : '2px', transition: 'left 0.3s ease', boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }} />
                </div>
              </div>
            )}
            <a href="/" className="btn-sm outline" style={{ color: 'var(--text)' }}>View Site</a>
            <button onClick={handleLogout} className="btn-sm filled" style={{ background: 'rgba(244, 20, 20, 0.94)' }}>Logout</button>
          </div>
        </div>

        {/* Admin Tabs */}
        <div style={{ display: 'flex', gap: '12px', marginBottom: '32px' }}>
          <button 
            onClick={() => setActiveTab('messages')}
            className={`btn-sm ${activeTab === 'messages' ? 'filled' : 'outline'}`}
            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <IconMail /> {messages.length > 0 ? `Messages (${messages.length})` : 'Messages'}
          </button>
          <button 
            onClick={() => setActiveTab('projects')}
            className={`btn-sm ${activeTab === 'projects' ? 'filled' : 'outline'}`}
            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <IconRocket /> {(() => {
              const total = projects.length + (settings?.miniProjects?.length || 0);
              return total > 0 ? `Projects (${total})` : 'Projects';
            })()}
          </button>
        </div>

        {/* Main Content Area */}
        <div className="contact-inner" style={{ maxWidth: '100%', padding: '32px' }}>
          
          {activeTab === 'messages' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h3 style={{ fontSize: '20px', fontFamily: "'Syne', sans-serif" }}>Incoming Messages</h3>
              {messages.length === 0 ? (
                <p style={{ color: 'var(--text-muted)' }}>No messages yet.</p>
              ) : (
                messages.map(msg => {
                  const remainingMs = new Date(msg.createdAt).getTime() + 7 * 24 * 60 * 60 * 1000 - Date.now();
                  const daysLeft = Math.max(0, Math.ceil(remainingMs / (24 * 60 * 60 * 1000)));
                  const expiryLabel = daysLeft === 0
                    ? 'Removing today'
                    : daysLeft === 1
                      ? '1 day left'
                      : `${daysLeft} days left`;

                  return (
                  <div key={msg._id} style={{ background: 'rgba(0,0,0,0.3)', padding: '20px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <strong style={{ fontSize: '16px', color: 'var(--accent3)' }}>{msg.name}</strong>
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{new Date(msg.createdAt).toLocaleString()}</span>
                    </div>
                    <div style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '12px' }}>{msg.email}</div>
                    <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>Subject: {msg.subject}</div>
                    <p style={{ fontSize: '14px', lineHeight: '1.6', background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px' }}>{msg.message}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px' }}>
                      <span style={{
                        fontSize: '12px',
                        padding: '4px 10px',
                        borderRadius: '100px',
                        background: daysLeft <= 2 ? 'rgba(244, 66, 66, 0.12)' : 'rgba(108, 99, 255, 0.12)',
                        color: daysLeft <= 2 ? '#ff7b7b' : 'var(--text-muted)',
                        border: `1px solid ${daysLeft <= 2 ? 'rgba(244, 66, 66, 0.25)' : 'rgba(255,255,255,0.08)'}`
                      }}>
                        Removes in: {expiryLabel}
                      </span>
                      <a
                        href={`https://mail.google.com/mail/?view=cm&fs=1&authuser=vrunddarji2005@gmail.com&to=${encodeURIComponent(msg.email)}&su=${encodeURIComponent(`Re: ${msg.subject}`)}&body=${encodeURIComponent(`\n\n--- Original Message from ${msg.name} (${msg.email}) ---\n${msg.message}`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-sm outline"
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', textDecoration: 'none' }}
                      >
                        <IconMail /> Reply
                      </a>
                    </div>
                  </div>
                  );
                })
              )}
            </div>
          )}

          {activeTab === 'projects' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '20px', fontFamily: "'Syne', sans-serif" }}>
                  Manage Projects {projects.length > 0 ? `(${projects.length})` : ''}
                </h3>
                <button 
                  onClick={() => showAddForm ? cancelForm() : setShowAddForm(true)}
                  className="btn-primary contact-submit" 
                  style={{ margin: 0, padding: '8px 16px', fontSize: '13px' }}
                >
                  {showAddForm ? 'Cancel' : '+ Add Project'}
                </button>
              </div>

              {showAddForm && (
                <div style={{ background: 'rgba(0,0,0,0.3)', padding: '24px', borderRadius: '16px', border: '1px solid rgba(108,99,255,0.3)', marginBottom: '16px' }}>
                  <h4 style={{ marginBottom: '16px', color: 'var(--accent)' }}>{editingProjectId ? 'Edit Project' : 'Create New Project'}</h4>
                  <form className="contact-form" style={{ marginTop: 0 }} onSubmit={handleAddProject}>
                    <div className="contact-row">
                      <div className="form-group">
                        <label className="form-label">Title</label>
                        <input className="form-input" required value={newProject.title} onChange={e => setNewProject({...newProject, title: e.target.value})} placeholder="e.g. NextJS SaaS" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Order (0 = first)</label>
                        <input className="form-input" type="number" required value={newProject.order} onChange={e => setNewProject({...newProject, order: e.target.value})} />
                      </div>
                    </div>
                    
                    <div className="form-group">
                        <label className="form-label">Description</label>
                        <textarea className="form-textarea" style={{ height: '80px' }} required value={newProject.description} onChange={e => setNewProject({...newProject, description: e.target.value})} placeholder="Describe the project..." />
                    </div>

                    <FeaturesEditor
                      features={newProject.features}
                      onChange={(updated) => setNewProject({ ...newProject, features: updated })}
                    />

                    <div className="contact-row">
                      <div className="form-group" style={{ flex: '1' }}>
                        <label className="form-label">Project Image</label>
                        {(imageFile || newProject.imageUrl) && (
                          <div style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                            <img
                              src={
                                imageFile
                                  ? URL.createObjectURL(imageFile)
                                  : newProject.imageUrl.startsWith('/uploads/')
                                    ? `${API_URL.replace('/api', '')}${newProject.imageUrl}`
                                    : newProject.imageUrl
                              }
                              alt="Project preview"
                              style={{ width: '120px', height: '80px', borderRadius: '8px', objectFit: 'cover', border: '1px solid rgba(108,99,255,0.4)' }}
                            />
                            <div style={{ color: 'var(--text-muted)', fontSize: '12px' }}>{imageFile ? 'New Image Preview (Unsaved)' : 'Current Project Image'}</div>
                          </div>
                        )}
                        <input className="form-input" type="file" accept="image/*" onChange={e => setImageFile(e.target.files[0])} style={{ padding: '12px' }} />
                        {editingProjectId && <small style={{ color: 'var(--text-muted)', marginTop: '8px', display: 'block' }}>Leave blank to keep current image</small>}
                      </div>
                    </div>

                    <div className="contact-row">
                      <div className="form-group">
                        <label className="form-label">Gradient (CSS)</label>
                        <input className="form-input" required value={newProject.gradient} onChange={e => setNewProject({...newProject, gradient: e.target.value})} placeholder="e.g. linear-gradient(...)" />
                      </div>
                      <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                        <label className="form-label">Tech Stack (click to toggle)</label>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', padding: '12px', background: 'rgba(0,0,0,0.2)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                          {['HTML5','CSS3','Tailwind','JavaScript','TypeScript','React','Next.js','Vue','Angular','Node.js','Python','Java','Go','PostgreSQL','MongoDB','Redis','Firebase','GraphQL','Docker','AWS','Stripe','FastAPI','LangChain','Pinecone','FHIR','Azure','K8s','Express'].map(tech => {
                            const selected = newProject.stack.split(',').map(s => s.trim()).filter(Boolean).includes(tech);
                            return (
                              <button
                                key={tech}
                                type="button"
                                onClick={() => {
                                  const currentStack = newProject.stack.split(',').map(s => s.trim()).filter(Boolean);
                                  const newStack = selected
                                    ? currentStack.filter(t => t !== tech)
                                    : [...currentStack, tech];
                                  setNewProject({...newProject, stack: newStack.join(', ')});
                                }}
                                style={{
                                  padding: '6px 12px', borderRadius: '20px', fontSize: '12px', cursor: 'pointer',
                                  background: selected ? 'rgba(108,99,255,0.3)' : 'rgba(255,255,255,0.04)',
                                  border: selected ? '1px solid var(--accent)' : '1px solid rgba(255,255,255,0.08)',
                                  color: selected ? '#fff' : 'var(--text-muted)',
                                  transition: 'all 0.2s ease', fontWeight: selected ? '600' : '400'
                                }}
                              >
                                {tech}
                              </button>
                            );
                          })}
                        </div>
                        <input 
                          className="form-input" 
                          value={newProject.stack} 
                          onChange={e => setNewProject({...newProject, stack: e.target.value})} 
                          placeholder="Or type custom: React, Node.js, MongoDB"
                          style={{ marginTop: '8px', fontSize: '12px' }}
                        />
                      </div>
                    </div>

                    <div className="contact-row">
                      <div className="form-group">
                        <label className="form-label">Live URL</label>
                        <input className="form-input" type="url" value={newProject.liveUrl} onChange={e => setNewProject({...newProject, liveUrl: e.target.value})} placeholder="https://..." />
                      </div>
                      <div className="form-group">
                        <label className="form-label">GitHub URL</label>
                        <input className="form-input" type="url" value={newProject.githubUrl} onChange={e => setNewProject({...newProject, githubUrl: e.target.value})} placeholder="https://github.com/..." />
                      </div>
                    </div>

                    <button type="submit" className="btn-primary contact-submit" disabled={loading}>
                      {loading ? 'Saving...' : 'Save Project'}
                    </button>
                  </form>
                </div>
              )}
              
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                  <thead style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                    <tr>
                      <th style={{ padding: '16px', color: 'var(--text-muted)', fontSize: '13px' }}>Order</th>
                      <th style={{ padding: '16px', color: 'var(--text-muted)', fontSize: '13px' }}>Title</th>
                      <th style={{ padding: '16px', color: 'var(--text-muted)', fontSize: '13px' }}>Stack</th>
                      <th style={{ padding: '16px', color: 'var(--text-muted)', fontSize: '13px' }}>Links</th>
                      <th style={{ padding: '16px', color: 'var(--text-muted)', fontSize: '13px', textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {projects.map((p, idx) => (
                      <tr
                        key={p._id}
                        draggable
                        onDragStart={() => setDragProjectIdx(idx)}
                        onDragOver={(e) => {
                          e.preventDefault();
                          if (dragOverProjectIdx !== idx) setDragOverProjectIdx(idx);
                        }}
                        onDrop={() => handleProjectDrop(idx)}
                        onDragEnd={() => {
                          setDragProjectIdx(null);
                          setDragOverProjectIdx(null);
                        }}
                        style={{
                          borderBottom: '1px solid rgba(255,255,255,0.05)',
                          cursor: 'grab',
                          background: dragOverProjectIdx === idx && dragProjectIdx !== idx
                            ? 'rgba(108, 99, 255, 0.14)'
                            : dragProjectIdx === idx
                              ? 'rgba(255, 255, 255, 0.04)'
                              : 'transparent',
                          transition: 'background 0.15s ease',
                        }}
                      >
                        <td style={{ padding: '16px', fontSize: '14px', whiteSpace: 'nowrap' }}>
                          <span style={{ color: 'var(--text-muted)', marginRight: '10px', userSelect: 'none' }} title="Drag to reorder">⋮⋮</span>
                          {p.order}
                        </td>
                        <td style={{ padding: '16px', fontSize: '14px', fontWeight: '500' }}>{p.title}</td>
                        <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-muted)' }}>
                          {p.stack.slice(0, 3).join(', ')}{p.stack.length > 3 ? '...' : ''}
                        </td>
                        <td style={{ padding: '16px', fontSize: '13px' }}>
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <a href={p.liveUrl} target="_blank" rel="noreferrer" style={{ color: 'var(--accent3)', textDecoration: 'none' }}>Live</a>
                            <a href={p.githubUrl} target="_blank" rel="noreferrer" style={{ color: 'var(--text)', textDecoration: 'none' }}>GitHub</a>
                          </div>
                        </td>
                        <td style={{ padding: '16px', fontSize: '13px', textAlign: 'right' }}>
                          <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                            <button 
                              onClick={() => startEditing(p)} 
                              style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', padding: '4px 12px', color: 'var(--text)', borderRadius: '4px', cursor: 'pointer' }}
                            >
                              Edit
                            </button>
                            <button 
                              onClick={() => deleteProject(p._id)} 
                              style={{ background: 'transparent', border: '1px solid rgba(255,80,80,0.4)', padding: '4px 12px', color: '#ff5050', borderRadius: '4px', cursor: 'pointer' }}
                            >
                              ✕
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {activeTab === 'projects' && (
          <div className="contact-inner" style={{ maxWidth: '100%', padding: '32px', marginTop: '28px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '20px', fontFamily: "'Syne', sans-serif" }}>
                  Manage Mini Projects {settings?.miniProjects?.length ? `(${settings.miniProjects.length})` : ''}
                </h3>
                <button
                  onClick={() => (showMiniForm ? resetMiniForm() : setShowMiniForm(true))}
                  className="btn-primary contact-submit"
                  style={{ margin: 0, padding: '8px 16px', fontSize: '13px' }}
                >
                  {showMiniForm ? 'Cancel' : '+ Add Mini Project'}
                </button>
              </div>

              {showMiniForm && (
                <div style={{ background: 'rgba(0,0,0,0.3)', padding: '24px', borderRadius: '16px', border: '1px solid rgba(108,99,255,0.3)', marginBottom: '16px' }}>
                  <h4 style={{ marginBottom: '16px', color: 'var(--accent)' }}>
                    {editingMiniIndex !== null ? 'Edit Mini Project' : 'Create New Mini Project'}
                  </h4>
                  <form className="contact-form" style={{ marginTop: 0 }} onSubmit={handleSaveMiniProject}>
                    <div className="contact-row">
                      <div className="form-group">
                        <label className="form-label">Title</label>
                        <input className="form-input" required value={miniForm.title} onChange={e => setMiniForm({ ...miniForm, title: e.target.value })} placeholder="e.g. Weather App" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Order (0 = first)</label>
                        <input className="form-input" type="number" required value={miniForm.order} onChange={e => setMiniForm({ ...miniForm, order: e.target.value })} />
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Description</label>
                      <textarea className="form-textarea" style={{ height: '80px' }} required value={miniForm.desc} onChange={e => setMiniForm({ ...miniForm, desc: e.target.value })} placeholder="Describe the mini project..." />
                    </div>

                    <FeaturesEditor
                      features={miniForm.features}
                      onChange={(updated) => setMiniForm({ ...miniForm, features: updated })}
                    />

                    <div className="contact-row">
                      <div className="form-group" style={{ flex: '1' }}>
                        <label className="form-label">Project Image</label>
                        {(miniImageFile || miniForm.imageUrl) && (
                          <div style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                            <img
                              src={miniImageFile ? URL.createObjectURL(miniImageFile) : (miniForm.imageUrl.startsWith('/uploads/') ? `${API_URL.replace('/api', '')}${miniForm.imageUrl}` : miniForm.imageUrl)}
                              alt="Mini project preview"
                              style={{ width: '120px', height: '80px', borderRadius: '8px', objectFit: 'cover', border: '1px solid rgba(108,99,255,0.4)' }}
                            />
                            <div style={{ color: 'var(--text-muted)', fontSize: '12px' }}>
                              {miniImageFile ? 'New Image Preview (Unsaved)' : 'Current Project Image'}
                            </div>
                          </div>
                        )}
                        <input className="form-input" type="file" accept="image/*" onChange={e => setMiniImageFile(e.target.files[0])} style={{ padding: '12px' }} />
                      </div>
                    </div>

                    <div className="contact-row">
                      <div className="form-group">
                        <label className="form-label">Background Gradient (CSS)</label>
                        <input className="form-input" value={miniForm.bgGradient} onChange={e => setMiniForm({ ...miniForm, bgGradient: e.target.value })} placeholder="linear-gradient(...)" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Tags (comma-separated)</label>
                        <input className="form-input" value={miniForm.tags} onChange={e => setMiniForm({ ...miniForm, tags: e.target.value })} placeholder="HTML5, CSS3, JavaScript" />
                      </div>
                    </div>

                    <div className="contact-row">
                      <div className="form-group">
                        <label className="form-label">Live URL</label>
                        <input className="form-input" type="url" value={miniForm.liveUrl} onChange={e => setMiniForm({ ...miniForm, liveUrl: e.target.value })} placeholder="https://..." />
                      </div>
                      <div className="form-group">
                        <label className="form-label">GitHub URL</label>
                        <input className="form-input" type="url" value={miniForm.githubUrl} onChange={e => setMiniForm({ ...miniForm, githubUrl: e.target.value })} placeholder="https://github.com/..." />
                      </div>
                    </div>

                    <button type="submit" className="btn-primary contact-submit" disabled={loading}>
                      {loading ? 'Saving...' : 'Save Mini Project'}
                    </button>
                  </form>
                </div>
              )}

              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                  <thead style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                    <tr>
                      <th style={{ padding: '16px', color: 'var(--text-muted)', fontSize: '13px' }}>Order</th>
                      <th style={{ padding: '16px', color: 'var(--text-muted)', fontSize: '13px' }}>Title</th>
                      <th style={{ padding: '16px', color: 'var(--text-muted)', fontSize: '13px' }}>Tags</th>
                      <th style={{ padding: '16px', color: 'var(--text-muted)', fontSize: '13px' }}>Links</th>
                      <th style={{ padding: '16px', color: 'var(--text-muted)', fontSize: '13px', textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(settings?.miniProjects || []).map((mp, idx) => (
                      <tr
                        key={mp._id || idx}
                        draggable
                        onDragStart={() => setDragMiniIdx(idx)}
                        onDragOver={(e) => {
                          e.preventDefault();
                          if (dragOverMiniIdx !== idx) setDragOverMiniIdx(idx);
                        }}
                        onDrop={() => handleMiniDrop(idx)}
                        onDragEnd={() => {
                          setDragMiniIdx(null);
                          setDragOverMiniIdx(null);
                        }}
                        style={{
                          borderBottom: '1px solid rgba(255,255,255,0.05)',
                          cursor: 'grab',
                          background: dragOverMiniIdx === idx && dragMiniIdx !== idx
                            ? 'rgba(108, 99, 255, 0.14)'
                            : dragMiniIdx === idx
                              ? 'rgba(255, 255, 255, 0.04)'
                              : 'transparent',
                          transition: 'background 0.15s ease',
                        }}
                      >
                        <td style={{ padding: '16px', fontSize: '14px', whiteSpace: 'nowrap' }}>
                          <span style={{ color: 'var(--text-muted)', marginRight: '10px', userSelect: 'none' }} title="Drag to reorder">⋮⋮</span>
                          {mp.order || 0}
                        </td>
                        <td style={{ padding: '16px', fontSize: '14px', fontWeight: '500' }}>{mp.title}</td>
                        <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-muted)' }}>
                          {(mp.tags || []).slice(0, 3).join(', ')}{(mp.tags || []).length > 3 ? '...' : ''}
                        </td>
                        <td style={{ padding: '16px', fontSize: '13px' }}>
                          <div style={{ display: 'flex', gap: '8px' }}>
                            {mp.liveUrl && <a href={mp.liveUrl} target="_blank" rel="noreferrer" style={{ color: 'var(--accent3)', textDecoration: 'none' }}>Live</a>}
                            {mp.githubUrl && <a href={mp.githubUrl} target="_blank" rel="noreferrer" style={{ color: 'var(--text)', textDecoration: 'none' }}>GitHub</a>}
                          </div>
                        </td>
                        <td style={{ padding: '16px', fontSize: '13px', textAlign: 'right' }}>
                          <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                            <button
                              onClick={() => startEditingMini(mp, idx)}
                              style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', padding: '4px 12px', color: 'var(--text)', borderRadius: '4px', cursor: 'pointer' }}
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => deleteMiniProject(idx)}
                              style={{ background: 'transparent', border: '1px solid rgba(255,80,80,0.4)', padding: '4px 12px', color: '#ff5050', borderRadius: '4px', cursor: 'pointer' }}
                            >
                              ✕
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {(!settings?.miniProjects || settings.miniProjects.length === 0) && (
                      <tr>
                        <td colSpan={5} style={{ padding: '20px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '14px' }}>
                          No mini projects yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Admin;
