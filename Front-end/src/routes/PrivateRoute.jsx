import PropTypes from 'prop-types';
import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children }) => {
    const userData = localStorage.getItem("Usuario:usaerData");

    return userData ? children : <Navigate to="/login" />;
};

PrivateRoute.propTypes = {
    children: PropTypes.node
};

export default PrivateRoute;