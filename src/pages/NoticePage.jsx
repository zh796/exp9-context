/**
 * 方案一 · 公告中心页
 * 通过 useData() 获取全局 Context 中的 notices 数据
 */
import { useState, useMemo } from 'react'
import { useData } from '../context/DataContext'

const TYPE_COLORS = {
  选课: '#3b82f6', 作业: '#ef4444', 考试: '#f59e0b',
  通知: '#6b7280', 就业: '#10b981', 奖学金: '#8b5cf6'
}

export default function NoticePage() {
  const { notices } = useData()
  const [filterType, setFilterType] = useState('全部')
  const [onlyImportant, setOnlyImportant] = useState(false)
  const [selected, setSelected] = useState(null)

  const types = useMemo(() => ['全部', ...new Set(notices.map(n => n.type))], [notices])

  const filtered = useMemo(() => {
    return notices.filter(n => {
      const matchType = filterType === '全部' || n.type === filterType
      const matchImportant = !onlyImportant || n.important
      return matchType && matchImportant
    })
  }, [notices, filterType, onlyImportant])

  return (
    <div className="page">
      <div className="page-header">
        <h2>📢 公告中心</h2>
        <span className="source-tag source-orange">数据来源：全局 Context</span>
      </div>

      <div className="toolbar">
        <div className="type-filters">
          {types.map(t => (
            <button
              key={t}
              className={`tag-btn ${filterType === t ? 'active' : ''}`}
              style={filterType === t && t !== '全部' ? { backgroundColor: TYPE_COLORS[t], color: '#fff' } : {}}
              onClick={() => setFilterType(t)}
            >{t}</button>
          ))}
        </div>
        <label className="toggle-label">
          <input type="checkbox" checked={onlyImportant} onChange={e => setOnlyImportant(e.target.checked)} />
          仅看重要公告
        </label>
      </div>

      <div className="notice-list">
        {filtered.map(n => (
          <div key={n.id} className={`notice-card ${n.important ? 'notice-important' : ''} ${selected === n.id ? 'notice-expanded' : ''}`}
            onClick={() => setSelected(selected === n.id ? null : n.id)}>
            <div className="notice-head">
              <span className="notice-type-tag" style={{ backgroundColor: TYPE_COLORS[n.type] || '#999' }}>{n.type}</span>
              {n.important && <span className="notice-urgent">重要</span>}
              <span className="notice-title-main">{n.title}</span>
              <span className="notice-date-right">{n.date}</span>
            </div>
            {selected === n.id && (
              <div className="notice-body">{n.content}</div>
            )}
          </div>
        ))}
      </div>
      <div className="table-footer">共 {filtered.length} 条公告（点击展开详情）</div>
    </div>
  )
}
