import React, { useState } from 'react';
// Import the CSS module
import styles from './Login.module.css';

// This component receives a prop `onLoginSuccess` from App.jsx
// We'll call it to go back to the store after a successful login.
function Login({ onLoginSuccess }) {
  const [authTab, setAuthTab] = useState('signin'); // 'signin' or 'signup'

  // We can add form logic here later
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    // on successful login:
    // onLoginSuccess();
    alert('Login logic goes here!');
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    // on successful signup:
    // onLoginSuccess();
    alert('Signup logic goes here!');
  };

  return (
    <div className={styles.page}>
      <div className={styles['bg-effects']} aria-hidden="true">
        <div className={styles.blob}></div>
        <div className={styles.blob}></div>
        <div className={styles.blob}></div>
      </div>

      {/* Left hero content */}
      <section className={styles.hero} aria-label="Welcome">
        <div className={`${styles.badge} ${styles['no-select']}`} aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M12 3l2.6 5.3L20 9.4l-4 3.9.9 5.7L12 16.9 7.1 19l.9-5.7-4-3.9 5.4-1.1L12 3z"
              fill="currentColor"
              opacity=".7"
            />
          </svg>
          Shop smarter, sign in faster
        </div>

        <h1>Sign in to unlock fast checkout, order tracking, and personalized picks</h1>
        <p className={styles.lede}>
          One place for orders, wishlists, and rewards, with seamless sign‑in via Google, Apple,
          Meta, or a dedicated store account whenever preferred.
        </p>
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault(); // Stop the page from reloading
            onLoginSuccess(); // This runs () => setActiveSection('home')
          }}
          className={styles.backLink}
        >
          &larr; Back to TrenDora Store
        </a>
      </section>

      {/* Auth card */}
      <section className={styles['auth-wrap']} aria-label="Authentication">
        <div className={styles.card} role="region" aria-label="Sign in / Sign up">
          <div className={`${styles['card-head']} ${styles['no-select']}`}>
            <div className={styles.tabs}>
              {/* These are now controlled by React state */}
              <div
                className={`${styles.tab} ${authTab === 'signin' ? styles.active : ''}`}
                onClick={() => setAuthTab('signin')}
              >
                Sign in
              </div>
              <div
                className={`${styles.tab} ${authTab === 'signup' ? styles.active : ''}`}
                onClick={() => setAuthTab('signup')}
              >
                Create account
              </div>
            </div>
          </div>

          <div className={styles['card-body']}>
            <div className={styles.panels}>
              {/* Sign in panel */}
              <div
                className={`${styles.panel} ${styles['panel--signin']} ${authTab === 'signin' ? styles.active : ''
                  }`}
              >
                <div className={styles.oauths} aria-label="Sign in with">
                  <button
                    className={`${styles.btn} ${styles['no-select']}`}
                    data-provider="google"
                    type="button"
                    aria-label="Continue with Google"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="currentColor"
                      className="bi bi-google"
                      viewBox="0 0 16 16"
                    >
                      <path d="M15.545 6.558a9.4 9.4 0 0 1 .139 1.626c0 2.434-.87 4.492-2.384 5.885h.002C11.978 15.292 10.158 16 8 16A8 8 0 1 1 8 0a7.7 7.7 0 0 1 5.352 2.082l-2.284 2.284A4.35 4.35 0 0 0 8 3.166c-2.087 0-3.86 1.408-4.492 3.304a4.8 4.8 0 0 0 0 3.063h.003c.635 1.893 2.405 3.301 4.492 3.301 1.078 0 2.004-.276 2.722-.764h-.003a3.7 3.7 0 0 0 1.599-2.431H8v-3.08z" />
                    </svg>
                    Continue with Google
                  </button>
                  <button
                    className={`${styles.btn} ${styles['no-select']}`}
                    data-provider="apple"
                    type="button"
                    aria-label="Continue with Apple"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="currentColor"
                      className="bi bi-apple"
                      viewBox="0 0 16 16"
                    >
                      <path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516s1.52.087 2.475-1.258.762-2.391.728-2.43m3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422s1.675-2.789 1.698-2.854-.597-.79-1.254-1.157a3.7 3.7 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56s.625 1.924 1.273 2.796c.576.984 1.34 1.667 1.659 1.899s1.219.386 1.843.067c.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758q.52-1.185.473-1.282" />
                      <path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516s1.52.087 2.475-1.258.762-2.391.728-2.43m3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422s1.675-2.789 1.698-2.854-.597-.79-1.254-1.157a3.7 3.7 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56s.625 1.924 1.273 2.796c.576.984 1.34 1.667 1.659 1.899s1.219.386 1.843.067c.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758q.52-1.185.473-1.282" />
                    </svg>
                    Continue with Apple
                  </button>
                  <button
                    className={`${styles.btn} ${styles['no-select']}`}
                    data-provider="meta"
                    type="button"
                    aria-label="Continue with Meta"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="currentColor"
                      className="bi bi-meta"
                      viewBox="0 0 16 16"
                    >
                      <path
                        fillRule="evenodd"
                        d="M8.217 5.243C9.145 3.988 10.171 3 11.483 3 13.96 3 16 6.153 16.001 9.907c0 2.29-.986 3.725-2.757 3.725-1.543 0-2.395-.866-3.924-3.424l-.667-1.123-.118-.197a55 55 0 0 0-.53-.877l-1.178 2.08c-1.673 2.925-2.615 3.541-3.923 3.541C1.086 13.632 0 12.217 0 9.973 0 6.388 1.995 3 4.598 3q.477-.001.924.122c.31.086.611.22.913.407.577.359 1.154.915 1.782 1.714m1.516 2.224q-.378-.615-.727-1.133L9 6.326c.845-1.305 1.543-1.954 2.372-1.954 1.723 0 3.102 2.537 3.102 5.653 0 1.188-.39 1.877-1.195 1.877-.773 0-1.142-.51-2.61-2.87zM4.846 4.756c.725.1 1.385.634 2.34 2.001A212 212 0 0 0 5.551 9.3c-1.357 2.126-1.826 2.603-2.581 2.603-.777 0-1.24-.682-1.24-1.9 0-2.602 1.298-5.264 2.846-5.264q.137 0 .27.018"
                      />
                    </svg>
                    Continue with Meta
                  </button>
                </div>

                <div className={styles.divider}>
                  <span>or</span>
                </div>

                <form onSubmit={handleLoginSubmit} autoComplete="on" noValidate>
                  <div className={styles.field}>
                    <label htmlFor="si-email">Email</label>
                    <div className={styles.control}>
                      <input
                        id="si-email"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        placeholder="name@example.com"
                        required
                      />
                    </div>
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="si-password">Password</label>
                    <div className={styles.control}>
                      <input
                        id="si-password"
                        name="password"
                        type="password"
                        autoComplete="current-password"
                        placeholder="••••••••"
                        minLength={8}
                        required
                      />
                    </div>
                  </div>

                  <div className={styles.aux}>
                    <label className={styles.check}>
                      <input type="checkbox" name="remember" value="1" />
                      Remember me
                    </label>
                    <a className={`${styles.link} ${styles['no-select']}`} href="#">
                      Forgot password?
                    </a>
                  </div>

                  <button
                    type="submit"
                    className={`${styles.btn} ${styles['btn-cta']} ${styles['no-select']}`}
                  >
                    Sign in
                  </button>
                  <p id="signin-msg" className={styles.form__msg} aria-live="polite" hidden></p>
                </form>
              </div>

              {/* Sign up panel */}
              <div
                className={`${styles.panel} ${styles['panel--signup']} ${authTab === 'signup' ? styles.active : ''
                  }`}
              >
                <div className={styles.oauths} aria-label="Sign up with">
                  <button
                    className={`${styles.btn} ${styles['no-select']}`}
                    data-provider="google"
                    type="button"
                    aria-label="Sign up with Google"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="currentColor"
                      className="bi bi-google"
                      viewBox="0 0 16 16"
                    >
                      <path d="M15.545 6.558a9.4 9.4 0 0 1 .139 1.626c0 2.434-.87 4.492-2.384 5.885h.002C11.978 15.292 10.158 16 8 16A8 8 0 1 1 8 0a7.7 7.7 0 0 1 5.352 2.082l-2.284 2.284A4.35 4.35 0 0 0 8 3.166c-2.087 0-3.86 1.408-4.492 3.304a4.8 4.8 0 0 0 0 3.063h.003c.635 1.893 2.405 3.301 4.492 3.301 1.078 0 2.004-.276 2.722-.764h-.003a3.7 3.7 0 0 0 1.599-2.431H8v-3.08z" />
                    </svg>
                    Sign up with Google
                  </button>

                  <button
                    className={`${styles.btn} ${styles['no-select']}`}
                    data-provider="apple"
                    type="button"
                    aria-label="Sign up with Apple"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="currentColor"
                      className="bi bi-apple"
                      viewBox="0 0 16 16"
                    >
                      <path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516s1.52.087 2.475-1.258.762-2.391.728-2.43m3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422s1.675-2.789 1.698-2.854-.597-.79-1.254-1.157a3.7 3.7 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56s.625 1.924 1.273 2.796c.576.984 1.34 1.667 1.659 1.899s1.219.386 1.843.067c.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758q.52-1.185.473-1.282" />
                      <path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516s1.52.087 2.475-1.258.762-2.391.728-2.43m3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422s1.675-2.789 1.698-2.854-.597-.79-1.254-1.157a3.7 3.7 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56s.625 1.924 1.273 2.796c.576.984 1.34 1.667 1.659 1.899s1.219.386 1.843.067c.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758q.52-1.185.473-1.282" />
                    </svg>
                    Sign up with Apple
                  </button>

                  <button
                    className={`${styles.btn} ${styles['no-select']}`}
                    data-provider="meta"
                    type="button"
                    aria-label="Sign up with Meta"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="currentColor"
                      className="bi bi-meta"
                      viewBox="0 0 16 16"
                    >
                      <path
                        fillRule="evenodd"
                        d="M8.217 5.243C9.145 3.988 10.171 3 11.483 3 13.96 3 16 6.153 16.001 9.907c0 2.29-.986 3.725-2.757 3.725-1.543 0-2.395-.866-3.924-3.424l-.667-1.123-.118-.197a55 55 0 0 0-.53-.877l-1.178 2.08c-1.673 2.925-2.615 3.541-3.923 3.541C1.086 13.632 0 12.217 0 9.973 0 6.388 1.995 3 4.598 3q.477-.001.924.122c.31.086.611.22.913.407.577.359 1.154.915 1.782 1.714m1.516 2.224q-.378-.615-.727-1.133L9 6.326c.845-1.305 1.543-1.954 2.372-1.954 1.723 0 3.102 2.537 3.102 5.653 0 1.188-.39 1.877-1.195 1.877-.773 0-1.142-.51-2.61-2.87zM4.846 4.756c.725.1 1.385.634 2.34 2.001A212 212 0 0 0 5.551 9.3c-1.357 2.126-1.826 2.603-2.581 2.603-.777 0-1.24-.682-1.24-1.9 0-2.602 1.298-5.264 2.846-5.264q.137 0 .27.018"
                      />
                    </svg>
                    Sign up with Meta
                  </button>
                </div>
                <div className={styles.divider}>
                  <span>or</span>
                </div>
                <form onSubmit={handleSignupSubmit} autoComplete="on" noValidate>
                  <div className={styles.row}>
                    <div className={styles.field}>
                      <label htmlFor="su-name">Full name</label>
                      <div className={styles.control}>
                        <input
                          id="su-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          placeholder="Alex Doe"
                          required
                        />
                      </div>
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="su-email">Email</label>
                      <div className={styles.control}>
                        <input
                          id="su-email"
                          name="email"
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          placeholder="name@example.com"
                          required
                        />
                      </div>
                    </div>
                  </div>
                  <div className={styles.row}>
                    <div className={styles.field}>
                      <label htmlFor="su-password">Password</label>
                      <div className={styles.control}>
                        <input
                          id="su-password"
                          name="password"
                          type="password"
                          autoComplete="new-password"
                          placeholder="At least 8 characters"
                          minLength={8}
                          required
                        />
                      </div>
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="su-password2">Confirm password</label>
                      <div className={styles.control}>
                        <input
                          id="su-password2"
                          name="password_confirm"
                          type="password"
                          autoComplete="new-password"
                          placeholder="Re‑enter password"
                          minLength={8}
                          required
                        />
                      </div>
                    </div>
                  </div>
                  <div className={styles.aux}>
                    <label className={`${styles.check} ${styles['no-select']}`}>
                      <input type="checkbox" name="terms" required />I agree to the Terms
                    </label>
                  </div>
                  <button
                    type="submit"
                    className={`${styles.btn} ${styles['btn-cta']} ${styles['no-select']}`}
                  >
                    Create account
                  </button>
                  <p id="signup-msg" className={styles.form__msg} aria-live="polite" hidden></p>
                </form>
              </div>
            </div>
          </div>

          <div className={styles['card-foot']}>
            By continuing, there is agreement to our Terms of Service and acknowledgment of the
            Privacy Policy.
          </div>
        </div>
      </section>
    </div>
  );
}

export default Login;