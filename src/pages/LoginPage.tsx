import { useAuth } from "../context/AuthContext";

function LoginPage() {
  const { login } = useAuth();

  const handleLogin = () => {
    login();
  };

  return (
    <main>
      <h2>Login Page</h2>
      <button onClick={handleLogin}>Login</button>
    </main>
  );
}

export default LoginPage;