import { Navigate } from "react-router-dom";
import { useAuth } from "../features/auth/context/AuthContext";

interface ProtectedRouteProps {
    allowedRole: string;
    children: React.ReactNode;
}

const ProtectedRoute = ({allowedRole, children}: ProtectedRouteProps) => {
    const { user } = useAuth();

    if(!user) {
        return <Navigate to="/" replace />;
    }

    if(user.role.toLowerCase() !== allowedRole.toLowerCase()) {
        return <Navigate to="/" replace />;
    }

    return children;
}

export default ProtectedRoute;