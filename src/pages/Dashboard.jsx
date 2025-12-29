import React, { useEffect, useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { getDashboardStats } from '../services/api'
import './Dashboard.css'

const Dashboard = () => {
  const { user } = useAuth()
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    setLoading(true)
    try {
      const data = await getDashboardStats()
      setStats(data)
    } catch (error) {
      console.error('Error fetching stats:', error)
    } finally {
      setLoading(false)
    }
  }

  const StatCard = ({ title, value, icon, color, change, prefix = '', suffix = '' }) => (
    <div className="stat-card">
      <div className="stat-card-content">
        <div>
          <p className="stat-card-title">{title}</p>
          <p className="stat-card-value">
            {prefix}{typeof value === 'number' ? value.toLocaleString() : value}{suffix}
          </p>
          {change !== undefined && (
            <div className="stat-card-change">
              <svg className={`change-icon ${change >= 0 ? 'positive' : 'negative'}`} viewBox="0 0 20 20" fill="currentColor">
                {change >= 0 ? (
                  <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                ) : (
                  <path fillRule="evenodd" d="M12 13a1 1 0 110 2H7a1 1 0 01-1-1v-5a1 1 0 112 0v2.586l4.293-4.293a1 1 0 011.414 0L16 9.586a1 1 0 01-1.414 1.414L12 8.414 8.414 12H12z" clipRule="evenodd" />
                )}
              </svg>
              <span className={`change-text ${change >= 0 ? 'positive' : 'negative'}`}>
                {Math.abs(change)}% from last month
              </span>
            </div>
          )}
        </div>
        <div className={`stat-card-icon ${color}`}>
          {icon}
        </div>
      </div>
    </div>
  )

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    )
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">Dashboard Overview</h1>
          <p className="dashboard-subtitle">
            Welcome back, {user?.name}! Here's what's happening with your commodities.
          </p>
        </div>
        <div className="dashboard-header-actions">
          <span className="user-role-badge">
            {user?.role === 'manager' ? 'Manager' : 'Store Keeper'}
          </span>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Total Products"
          value={stats.totalProducts}
          icon={
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 6h-4V4c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zM10 4h4v2h-4V4zm10 16H4V8h16v12z" />
            </svg>
          }
          color="blue"
        />
        
        <StatCard
          title="Low Stock Items"
          value={stats.lowStock}
          icon={
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
            </svg>
          }
          color="red"
        />
        
        <StatCard
          title="Total Inventory Value"
          value={stats.totalValue}
          prefix="$"
          icon={
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z" />
            </svg>
          }
          color="green"
          change={stats.monthlyGrowth}
        />
        
        <StatCard
          title="Monthly Growth"
          value={stats.monthlyGrowth}
          suffix="%"
          icon={
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z" />
            </svg>
          }
          color="purple"
          change={stats.monthlyGrowth}
        />
      </div>

      <div className="dashboard-content">
        <div className="dashboard-section">
          <div className="section-header">
            <h2 className="section-title">Recent Activity</h2>
            <button className="section-action">View All</button>
          </div>
          <div className="activity-list">
            {[
              { action: 'Added 50kg of Coffee Beans', time: '2 hours ago', user: 'John Manager' },
              { action: 'Updated pricing for Wheat Flour', time: '5 hours ago', user: 'Jane Keeper' },
              { action: 'Low stock alert: Olive Oil', time: '1 day ago', user: 'System' },
              { action: 'Monthly inventory audit completed', time: '2 days ago', user: 'John Manager' },
              { action: 'New supplier contract signed', time: '3 days ago', user: 'John Manager' },
            ].map((activity, index) => (
              <div key={index} className="activity-item">
                <div className="activity-icon">
                  <div className="activity-dot"></div>
                </div>
                <div className="activity-details">
                  <p className="activity-action">{activity.action}</p>
                  <p className="activity-meta">
                    By {activity.user} • {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="dashboard-section">
          <div className="section-header">
            <h2 className="section-title">Quick Insights</h2>
            <button className="section-action">More Details</button>
          </div>
          <div className="insights-grid">
            <div className="insight-card">
              <h3 className="insight-title">Top Selling Category</h3>
              <p className="insight-value">Beverages</p>
              <p className="insight-subtext">32% of total sales</p>
            </div>
            <div className="insight-card">
              <h3 className="insight-title">Average Stock Value</h3>
              <p className="insight-value">$364.52</p>
              <p className="insight-subtext">Per product category</p>
            </div>
            <div className="insight-card">
              <h3 className="insight-title">Reorder Points</h3>
              <p className="insight-value">8 Items</p>
              <p className="insight-subtext">Need immediate attention</p>
            </div>
            <div className="insight-card">
              <h3 className="insight-title">Monthly Orders</h3>
              <p className="insight-value">156</p>
              <p className="insight-subtext">12% increase from last month</p>
            </div>
          </div>
        </div>
      </div>

      <div className="dashboard-notice">
        <div className="notice-icon">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
          </svg>
        </div>
        <div className="notice-content">
          <h3 className="notice-title">Manager Exclusive Access</h3>
          <p className="notice-text">
            As a Manager, you have full access to all dashboard features, analytics, and administrative controls.
            Store Keepers cannot view this dashboard.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Dashboard