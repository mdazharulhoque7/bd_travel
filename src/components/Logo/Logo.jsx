import logo from '../../assets/logo.svg'
import './Logo.css'

const Logo = () => {
  return (
      <div className='flex-center'>
          <img src={logo} alt="" />
          <h1>BDTravel</h1>
    </div>
  )
}

export default Logo