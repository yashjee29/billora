import AppRoutes from "./app/routes"
import { AuthProvider } from "./features/auth/context/AuthContext"

function App() {
  return (
    <div className="min-h-screen text-white bg-black">
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </div>
  )
}

export default App
