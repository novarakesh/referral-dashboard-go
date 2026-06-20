import { useEffect, useState } from 'react'
import Cookies from 'js-cookie'
import Navbar from '../../components/Navbar'
import './index.css'

const Dashboard = () => {
  const [data, setData] = useState(null)
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('desc')
  const [loading, setLoading] = useState(true)
  const [searchLoading, setSearchLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [currentPage, setCurrentPage] = useState(1)

  useEffect(() => {
    getDashboardData(false)
  }, [sort])

  useEffect(() => {
    const timer = setTimeout(() => {
      getDashboardData(true)
    }, 500)

    return () => clearTimeout(timer)
  }, [search])

  const getDashboardData = async (isSearch = false) => {
    if (isSearch) {
      setSearchLoading(true)
    } else {
      setLoading(true)
    }

    const token = Cookies.get('jwt_token')

    let url = 'https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/referrals'

    if (search !== '') {
      url += `?search=${search}&sort=${sort}`
    } else {
      url += `?sort=${sort}`
    }

    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const responseData = await response.json()
      console.log(responseData)

      if (response.ok) {
        setData(responseData.data)
        setErrorMsg('')
      } else {
        setErrorMsg(responseData.message || 'Something went wrong')
      }
    } catch (error) {
      setErrorMsg('Network Error')
    }

    if (isSearch) {
      setSearchLoading(false)
    } else {
      setLoading(false)
    }
  }

  const copyText = text => {
    navigator.clipboard.writeText(text)
  }

  if (loading && !data) {
    return <p>Loading...</p>
  }

  if (errorMsg) {
    return <p>{errorMsg}</p>
  }

  const referrals = data?.referrals || []

  const itemsPerPage = 10

  const totalPages = Math.ceil(referrals.length / itemsPerPage)

  const startIndex = (currentPage - 1) * itemsPerPage

  const currentItems = referrals.slice(startIndex, startIndex + itemsPerPage)

  return (
    <div className="dashboard-container">
      <Navbar />

      <h1 className="dashboard-heading">Referral Dashboard</h1>

      <p className="dashboard-description">
        Track your referrals, earnings, and partner activity in one place.
      </p>

      <section className="overview-section">
        <h2 className="section-title">Overview</h2>

        <div className="overview-cards">
          {data.metrics.map(each => (
            <div className="metric-card" key={each.id}>
              <h3>{each.label}</h3>
              <p>{each.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="service-summary-card">
        <h2 className="section-title">Service Summary</h2>

        <div className="summary-grid">
          <div className="summary-item">
            <span>Service</span>
            <p>{data.serviceSummary.service}</p>
          </div>

          <div className="summary-item">
            <span>Your Referrals</span>
            <p>{data.serviceSummary.yourReferrals}</p>
          </div>

          <div className="summary-item">
            <span>Active Referrals</span>
            <p>{data.serviceSummary.activeReferrals}</p>
          </div>

          <div className="summary-item">
            <span>Total Earnings</span>
            <p>{data.serviceSummary.totalRefEarnings}</p>
          </div>
        </div>
      </section>

      <section className="referral-card">
        <h2 className="section-title">Refer Friends & Earn</h2>
        <div className='ref-box'>
          <div className="copy-box">
            <label>Your Referral Link</label>

            <div className="copy-input-container">
              <input readOnly value={data.referral.link} />

              <button onClick={() => copyText(data.referral.link)}>
                Copy
              </button>
            </div>
          </div>

          <div className="copy-box">
            <label>Your Referral Code</label>

            <div className="copy-input-container">
              <input readOnly value={data.referral.code} />

              <button onClick={() => copyText(data.referral.code)}>
                Copy
              </button>
            </div>
          </div>
        </div>  
      </section>

      <section className="table-card">
        <h2 className="section-title">All Referrals</h2>

        <div className="table-controls">
          <input
            className="search-input"
            type="search"
            placeholder="Search referrals..."
            value={search}
            onChange={e => {
              setSearch(e.target.value)
              setCurrentPage(1)
            }}
          />

          <select
            className="sort-select"
            value={sort}
            onChange={e => setSort(e.target.value)}
          >
            <option value="desc">Newest First</option>
            <option value="asc">Oldest First</option>
          </select>
        </div>

        {searchLoading && <p>Searching...</p>}

        <table className="referral-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Service</th>
              <th>Date</th>
              <th>Profit</th>
            </tr>
          </thead>

          <tbody>
            {currentItems.map(each => (
              <tr
                key={each.id}
                onClick={() => (window.location.href = `/referral/${each.id}`)}
              >
                <td>{each.name}</td>
                <td>{each.serviceName}</td>
                <td>{each.date}</td>
                <td>${each.profit}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="pagination">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(p => p - 1)}
          >
            Previous
          </button>

          <span>
            Showing {startIndex + 1}-
            {Math.min(startIndex + itemsPerPage, referrals.length)} of{' '}
            {referrals.length}
          </span>

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(p => p + 1)}
          >
            Next
          </button>
        </div>
      </section>
    </div>
  )
}

export default Dashboard