/**
 * 方案一 · 学生管理页
 * 通过 useData() 获取全局 Context 中的 students 和 courses 数据
 * 演示跨数据关联查询（全局共享的优势）
 */
import { useState, useMemo } from 'react'
import { useData } from '../context/DataContext'

export default function StudentPage() {
  const { students, setStudents, courses } = useData()
  const [search, setSearch] = useState('')
  const [sortField, setSortField] = useState('studentId')

  const filtered = useMemo(() => {
    return students
      .filter(s => s.name.includes(search) || s.studentId.includes(search) || s.major.includes(search))
      .sort((a, b) => {
        if (sortField === 'gpa') return b.gpa - a.gpa
        return a[sortField]?.localeCompare?.(b[sortField]) ?? 0
      })
  }, [students, search, sortField])

  const handleDelete = (id) => {
    setStudents(prev => prev.filter(s => s.id !== id))
  }

  // 利用全局共享的 courses 数据关联显示学生已选课程名称
  const getCourseNames = (courseIds) => {
    return courseIds
      .map(id => courses.find(c => c.id === id)?.name)
      .filter(Boolean)
      .join('、')
  }

  return (
    <div className="page">
      <div className="page-header">
        <h2>👨‍🎓 学生管理</h2>
        <span className="source-tag source-green">数据来源：全局 Context（含跨数据关联）</span>
      </div>

      <div className="toolbar">
        <input
          className="search-input"
          placeholder="搜索姓名、学号或专业..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select className="filter-select" value={sortField} onChange={e => setSortField(e.target.value)}>
          <option value="studentId">按学号排序</option>
          <option value="name">按姓名排序</option>
          <option value="gpa">按GPA排序</option>
        </select>
      </div>

      <div className="card-grid">
        {filtered.map(s => (
          <div key={s.id} className="student-card">
            <div className="student-avatar">{s.name[0]}</div>
            <div className="student-info">
              <div className="student-name">{s.name}</div>
              <div className="student-meta">
                <span>{s.studentId}</span>
                <span>{s.major}</span>
                <span>{s.grade}级</span>
              </div>
              <div className="student-gpa">
                GPA: <strong className={s.gpa >= 3.8 ? 'gpa-high' : s.gpa >= 3.0 ? 'gpa-mid' : 'gpa-low'}>{s.gpa}</strong>
              </div>
              <div className="student-courses">
                <small>已选：{getCourseNames(s.courses) || '暂无'}</small>
              </div>
            </div>
            <button className="btn-danger-sm" onClick={() => handleDelete(s.id)}>移除</button>
          </div>
        ))}
      </div>
      <div className="table-footer">共 {filtered.length} 名学生</div>
    </div>
  )
}
