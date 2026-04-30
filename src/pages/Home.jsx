/**
 * 方案一 · 首页
 * 通过 useData() 消费全局 Context，无需自己加载数据
 */
import { useData } from '../context/DataContext'

export default function Home() {
  const { courses, students, notices, loadTime } = useData()

  const activeCourses = courses.filter(c => c.status === '进行中').length
  const totalStudents = students.length
  const importantNotices = notices.filter(n => n.important).length

  return (
    <div className="page">
      <div className="page-header">
        <h2>📊 系统概览</h2>
        <span className="load-tag">全局 Context 已加载 · 耗时 {loadTime}ms</span>
      </div>

      <div className="stats-grid">
        <div className="stat-card blue">
          <div className="stat-icon">📚</div>
          <div className="stat-info">
            <div className="stat-num">{courses.length}</div>
            <div className="stat-label">课程总数</div>
          </div>
          <div className="stat-sub">进行中 {activeCourses} 门</div>
        </div>
        <div className="stat-card green">
          <div className="stat-icon">👨‍🎓</div>
          <div className="stat-info">
            <div className="stat-num">{totalStudents}</div>
            <div className="stat-label">学生人数</div>
          </div>
          <div className="stat-sub">全部在读</div>
        </div>
        <div className="stat-card orange">
          <div className="stat-icon">📢</div>
          <div className="stat-info">
            <div className="stat-num">{notices.length}</div>
            <div className="stat-label">公告数量</div>
          </div>
          <div className="stat-sub">重要公告 {importantNotices} 条</div>
        </div>
        <div className="stat-card purple">
          <div className="stat-icon">⚡</div>
          <div className="stat-info">
            <div className="stat-num">1次</div>
            <div className="stat-label">数据加载</div>
          </div>
          <div className="stat-sub">全局共享，无重复请求</div>
        </div>
      </div>

      <div className="info-box">
        <h3>🔍 方案原理说明</h3>
        <ul>
          <li>✅ 应用启动时，<code>DataProvider</code> 一次性加载全部 JSON 数据</li>
          <li>✅ 数据存入全局 Context，所有页面通过 <code>useData()</code> 直接获取</li>
          <li>✅ 切换页面无需重新请求，数据持久存在于内存中</li>
          <li>⚠️ 首次加载时间稍长（需等待全量数据就绪）</li>
          <li>⚠️ Context 值更新时，所有消费组件均会重新渲染</li>
        </ul>
      </div>

      <div className="notice-preview">
        <h3>📌 最新公告</h3>
        {notices.slice(0, 3).map(n => (
          <div key={n.id} className={`notice-item ${n.important ? 'important' : ''}`}>
            <span className="notice-type">{n.type}</span>
            <span className="notice-title">{n.title}</span>
            <span className="notice-date">{n.date}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
