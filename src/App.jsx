/**
 * 方案一 App.jsx
 * 用 DataProvider 包裹整个应用，Context 数据对所有子组件可见
 */
import { useState } from 'react'
import { DataProvider } from './context/DataContext'
import Home from './pages/Home'
import CoursePage from './pages/CoursePage'
import StudentPage from './pages/StudentPage'
import NoticePage from './pages/NoticePage'
import './App.css'

const TABS = [
  { key: 'home', label: '🏠 首页' },
  { key: 'courses', label: '📚 课程管理' },
  { key: 'students', label: '👨‍🎓 学生管理' },
  { key: 'notices', label: '📢 公告中心' },
]

function AppContent() {
  const [activeTab, setActiveTab] = useState('home')

  const renderPage = () => {
    switch (activeTab) {
      case 'home':     return <Home />
      case 'courses':  return <CoursePage />
      case 'students': return <StudentPage />
      case 'notices':  return <NoticePage />
      default:         return <Home />
    }
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-title">
          <span className="badge">方案一</span>
          <h1>Context 全局状态管理</h1>
        </div>
        <nav className="app-nav">
          {TABS.map(tab => (
            <button
              key={tab.key}
              className={`nav-btn ${activeTab === tab.key ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </header>
      <main className="app-main">
        {renderPage()}
      </main>
      <footer className="app-footer">
        实验9 · 方案一：React Context API 全局数据加载
      </footer>
    </div>
  )
}

export default function App() {
  return (
    // DataProvider 包裹整个应用 —— 这是方案一的核心特征
    <DataProvider>
      <AppContent />
    </DataProvider>
  )
}
