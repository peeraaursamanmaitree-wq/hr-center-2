import { useState } from 'react'
import { Building2, CalendarDays, ClipboardList, Clock3, Home, Menu, Package, ScanLine, ShieldCheck, Users } from 'lucide-react'
import QRScanner from './components/QRScanner'
import { isSupabaseConfigured } from './lib/supabase'

const navItems = [
  { label: 'หน้าหลัก', icon: Home },
  { label: 'ใบลา', icon: CalendarDays },
  { label: 'เวลาทำงาน', icon: Clock3 },
  { label: 'PM-Shop', icon: Package },
  { label: 'จัดการพนักงาน', icon: Users },
]

export default function App() {
  const [active, setActive] = useState('หน้าหลัก')
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><Building2 size={22} /></div>
          <div><strong>HR CENTER</strong><small>PRINT MASTER · 2.0</small></div>
        </div>
        <p className="nav-caption">WORKSPACE</p>
        {navItems.map(({ label, icon: Icon }) => (
          <button key={label} className={`nav-item ${active === label ? 'active' : ''}`} onClick={() => { setActive(label); setMenuOpen(false) }}>
            <Icon size={18} /><span>{label}</span>
          </button>
        ))}
        <div className="sidebar-foot"><ShieldCheck size={16} /> Secure HR Workspace</div>
      </aside>

      <main className="main">
        <header className="topbar">
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="เปิดเมนู"><Menu /></button>
          <div><span className="top-label">PRINT MASTER CO., LTD.</span><h1>{active}</h1></div>
          <div className="avatar">HR</div>
        </header>

        <div className="content">
          <section className="welcome">
            <div>
              <p className="eyebrow">EMPLOYEE SELF-SERVICE PORTAL</p>
              <h2>HR CENTER <span>2.0</span></h2>
              <p>พื้นที่เริ่มต้นสำหรับระบบบริหารทรัพยากรบุคคล</p>
            </div>
            <div className="welcome-art"><ClipboardList size={64} strokeWidth={1.2} /></div>
          </section>

          <div className="status-row">
            <div className="status-card"><span className="status-dot" /> Frontend พร้อมทำงาน</div>
            <div className="status-card"><span className={`status-dot ${isSupabaseConfigured ? 'green' : 'amber'}`} /> {isSupabaseConfigured ? 'ตั้งค่า Supabase แล้ว' : 'รอเชื่อมต่อ Supabase'}</div>
          </div>

          {active === 'หน้าหลัก' ? (
            <>
              <div className="section-heading dashboard-heading"><div><p className="eyebrow">OVERVIEW</p><h2>ภาพรวมระบบ</h2></div></div>
              <div className="feature-grid">
                <div className="feature-card"><CalendarDays /><strong>Leave Management</strong><span>ระบบลาและอนุมัติ</span><small>อยู่ในแผนพัฒนา</small></div>
                <div className="feature-card"><Clock3 /><strong>Attendance</strong><span>เวลาทำงานและ OT</span><small>อยู่ในแผนพัฒนา</small></div>
                <div className="feature-card"><Package /><strong>PM-Shop</strong><span>สั่งซื้อและรับสินค้า</span><small>อยู่ในแผนพัฒนา</small></div>
                <div className="feature-card"><Users /><strong>Employee Center</strong><span>ทะเบียนพนักงานและสิทธิ์</span><small>อยู่ในแผนพัฒนา</small></div>
              </div>
              <QRScanner />
            </>
          ) : (
            <section className="panel empty-state">
              <ScanLine size={34} />
              <h2>{active}</h2>
              <p>โครงหน้าจอพร้อมแล้ว โมดูลนี้จะเชื่อมฐานข้อมูลและสิทธิ์ผู้ใช้งานในขั้นตอนถัดไป</p>
              <button className="secondary-button" onClick={() => setActive('หน้าหลัก')}>กลับหน้าหลัก</button>
            </section>
          )}
          <footer>HR CENTER 2.0 · Internal project starter · Print Master Co., Ltd.</footer>
        </div>
      </main>
    </div>
  )
}