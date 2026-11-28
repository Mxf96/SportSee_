import type { FormEvent } from "react";
import { useState } from "react";
import { Navigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { useLogin } from "../hooks/useLogin";
import "../styles/login.scss";

export function meta() {
  return [
    { title: "Connexion | SportSee" },
  ];
}

export default function Login() {
  const { isAuthenticated, isAuthReady } = useAuth();
  const { login, isLoading, error } = useLogin();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await login(username, password);
  }

  // Attendre la restauration de la session avant de rediriger.
  if (isAuthReady && isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <main className="login">
      <section className="login__left">
        <div className="login__logo">
          <span className="login__logo-icon">▥</span>
          <span>SPORTSEE</span>
        </div>

        <div className="login__card">
          <h1 className="login__title">
            Transformez
            <br />
            vos stats en résultats
          </h1>

          <h2 className="login__subtitle">Se connecter</h2>

          <form className="login__form" onSubmit={handleSubmit}>
            <div className="login__field">
              <label htmlFor="username">Nom d’utilisateur</label>

              <input
                id="username"
                name="username"
                type="text"
                autoComplete="username"
                required
                value={username}
                onChange={(event) => setUsername(event.target.value)}
              />
            </div>

            <div className="login__field">
              <label htmlFor="password">Mot de passe</label>

              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>

            {error && <p className="login__error">{error}</p>}

            <button
              className="login__button"
              type="submit"
              disabled={!isAuthReady || isLoading}
            >
              {isLoading ? "Connexion..." : "Se connecter"}
            </button>
          </form>

          <button className="login__forgot" type="button">
            Mot de passe oublié ?
          </button>
        </div>
      </section>

      <section className="login__background" aria-hidden="true" />
    </main>
  );
}
