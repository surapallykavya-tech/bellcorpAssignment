import {Navigate} from 'react-router-dom'
import Cookies from 'js-cookie'

const ProtectedRoute = ({children}) => {
    const token = Cookies.get('jwt_token')
    if (token === undefined) {
        return <Navigate to="/register" replace/>
    } 
    return children;

  }
  export default ProtectedRoute
