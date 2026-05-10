function Account({ onLogout }) {
  return (
    <div className="account">
      <h1>Welcome 🎉</h1>

      <p>This is your account page</p>

      <button onClick={onLogout}>
        Logout
      </button>
    </div>
  );
}

export default Account;