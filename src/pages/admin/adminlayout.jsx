import { Link, Outlet } from 'react-router-dom'

function Admin() {
  return (
    <>
      <nav>
        <Link to="admindashboard">Dashboard</Link><br></br>
        <Link to="userdetails">UserDetails</Link><br></br>
        <Link to="adminsettings">Settings</Link>
      </nav>

      <Outlet />
    </>
  )
}

export default Admin