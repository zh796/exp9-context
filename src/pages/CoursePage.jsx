/**
 * 方案一 · 课程管理页
 * 通过 useData() 获取全局 Context 中的 courses 数据，无需自己加载
 */
import { useState, useMemo } from 'react'
import { useData } from '../context/DataContext'

export default function CoursePage() {
  const { courses, setCourses } = useData()  // 直接从全局 Context 读取
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('全部')
  const [showForm, setShowForm] = useState(false)
  const [newCourse, setNewCourse] = useState({ name: '', teacher: '', credit: 3, time: '', room: '', status: '进行中' })

  const filtered = useMemo(() => {
    return courses.filter(c => {
      const matchSearch = c.name.includes(search) || c.teacher.includes(search)
      const matchStatus = filterStatus === '全部' || c.status === filterStatus
      return matchSearch && matchStatus
    })
  }, [courses, search, filterStatus])

  const handleAdd = () => {
    if (!newCourse.name || !newCourse.teacher) return
    const added = { ...newCourse, id: Date.now(), students: 0 }
    setCourses(prev => [...prev, added])  // 修改全局 Context 状态
    setNewCourse({ name: '', teacher: '', credit: 3, time: '', room: '', status: '进行中' })
    setShowForm(false)
  }

  const handleDelete = (id) => {
    setCourses(prev => prev.filter(c => c.id !== id))
  }

  return (
    <div className="page">
      <div className="page-header">
        <h2>📚 课程管理</h2>
        <span className="source-tag">数据来源：全局 Context</span>
      </div>

      <div className="toolbar">
        <input
          className="search-input"
          placeholder="搜索课程名称或教师..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select className="filter-select" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
          <option>全部</option>
          <option>进行中</option>
          <option>已结束</option>
          <option>未开始</option>
        </select>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? '✕ 取消' : '＋ 添加课程'}
        </button>
      </div>

      {showForm && (
        <div className="form-card">
          <h3>添加新课程</h3>
          <div className="form-row">
            <input placeholder="课程名称 *" value={newCourse.name} onChange={e => setNewCourse(p => ({...p, name: e.target.value}))} />
            <input placeholder="授课教师 *" value={newCourse.teacher} onChange={e => setNewCourse(p => ({...p, teacher: e.target.value}))} />
            <input type="number" placeholder="学分" value={newCourse.credit} onChange={e => setNewCourse(p => ({...p, credit: +e.target.value}))} />
          </div>
          <div className="form-row">
            <input placeholder="上课时间" value={newCourse.time} onChange={e => setNewCourse(p => ({...p, time: e.target.value}))} />
            <input placeholder="教室" value={newCourse.room} onChange={e => setNewCourse(p => ({...p, room: e.target.value}))} />
            <select value={newCourse.status} onChange={e => setNewCourse(p => ({...p, status: e.target.value}))}>
              <option>进行中</option>
              <option>未开始</option>
              <option>已结束</option>
            </select>
          </div>
          <button className="btn-primary" onClick={handleAdd}>保存</button>
        </div>
      )}

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>课程名称</th>
              <th>教师</th>
              <th>学分</th>
              <th>上课时间</th>
              <th>教室</th>
              <th>学生数</th>
              <th>状态</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(c => (
              <tr key={c.id}>
                <td><strong>{c.name}</strong></td>
                <td>{c.teacher}</td>
                <td>{c.credit}</td>
                <td>{c.time}</td>
                <td>{c.room}</td>
                <td>{c.students}</td>
                <td><span className={`status-badge ${c.status === '进行中' ? 'active' : c.status === '已结束' ? 'done' : 'pending'}`}>{c.status}</span></td>
                <td><button className="btn-danger-sm" onClick={() => handleDelete(c.id)}>删除</button></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="table-footer">共 {filtered.length} 门课程</div>
      </div>
    </div>
  )
}
