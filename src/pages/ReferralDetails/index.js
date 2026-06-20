import {useEffect, useState} from 'react'
import {useParams, Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import Navbar from '../../components/Navbar'
import './index.css'

const ReferralDetails = () => {
  const {id} = useParams()
  const [referral, setReferral] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    getReferralDetails()
  }, [id])

  const getReferralDetails = async () => {
    const token = Cookies.get('jwt_token')
    const url = `https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/referrals?id=${id}`

    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const result = await response.json()

      console.log('DETAIL RESPONSE:', result)

      if (response.ok) {
        if (result.data.id) {
          setReferral(result.data)
        } else if (result.data.referrals) {
          const selectedReferral = result.data.referrals.find(
            each => String(each.id) === String(id),
          )
          setReferral(selectedReferral)
        }
      } else {
        setErrorMsg(result.message || 'Referral not found')
      }
    } catch (error) {
      setErrorMsg('Network Error')
    }

    setIsLoading(false)
  }

  if (isLoading) {
    return <p>Loading...</p>
  }

  if (errorMsg) {
    return <p>{errorMsg}</p>
  }

  if (!referral) {
    return <h1>Referral not found</h1>
  }

  return (
    <div className="referral-page">
      <Navbar />
      <div className="referral-details-container">
        <Link to="/" className="back-link">
          ← Back to dashboard
        </Link>

        <div className="page-header">
          <h1>Referral Details</h1>
          <p>Full information for this referral partner.</p>
        </div>

        <div className="referral-card">
          <div className="card-top">
            <h2>{referral.name || 'N/A'}</h2>
            <span className="service-badge">{referral.serviceName || 'N/A'}</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">REFERRAL ID</span>
            <span className="detail-value">{referral.id}</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">NAME</span>
            <span className="detail-value">{referral.name || 'N/A'}</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">SERVICE NAME</span>
            <span className="detail-value">{referral.serviceName || 'N/A'}</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">DATE</span>
            <span className="detail-value">
              {referral.date ? referral.date.replace(/-/g, '/') : 'N/A'}
            </span>
          </div>

          <div className="detail-item">
            <span className="detail-label">PROFIT</span>
            <span className="detail-value">
              {referral.profit
                ? new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: 'USD',
                  }).format(referral.profit)
                : '$0'}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ReferralDetails