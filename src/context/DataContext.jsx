/**
 * 方案一：全局 Context 数据加载
 * 在应用启动时一次性加载全部 JSON 数据，所有页面共享此全局状态
 * 优点：数据只加载一次，全局共享，零冗余
 * 缺点：初始化时全量加载，Context 更新会触发所有消费组件重渲染
 */
import { createContext, useContext, useState, useEffect } from 'react'
import coursesData from '../assets/courses.json'
import studentsData from '../assets/students.json'
import noticesData from '../assets/notices.json'

// 创建全局 Context
export const DataContext = createContext(null)

// 全局数据 Provider
export function DataProvider({ children }) {
  const [courses, setCourses] = useState([])
  const [students, setStudents] = useState([])
  const [notices, setNotices] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadTime, setLoadTime] = useState(0)

  // 应用启动时，一次性加载全部数据
  useEffect(() => {
    const t0 = performance.now()

    // 模拟异步加载（实际场景可换成 fetch）
    const timer = setTimeout(() => {
      setCourses(coursesData)
      setStudents(studentsData)
      setNotices(noticesData)
      setLoading(false)
      const t1 = performance.now()
      setLoadTime((t1 - t0).toFixed(2))
      console.log('[Context] 全量数据加载完成，耗时:', (t1 - t0).toFixed(2), 'ms')
    }, 300) // 模拟网络延迟

    return () => clearTimeout(timer)
  }, []) // 空依赖数组 = 只在挂载时执行一次

  const value = {
    courses, setCourses,
    students, setStudents,
    notices, setNotices,
    loading,
    loadTime,
  }

  return (
    <DataContext.Provider value={value}>
      {loading ? (
        <div className="global-loading">
          <div className="spinner"></div>
          <p>全局数据加载中...</p>
        </div>
      ) : children}
    </DataContext.Provider>
  )
}

// 自定义 Hook，封装 useContext 调用，简化消费端代码
export function useData() {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useData 必须在 DataProvider 内部使用')
  return ctx
}
