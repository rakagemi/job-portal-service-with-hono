export const HomePage = () => `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>Job Portal API</title>

<style>
  body {
    margin: 0;
    font-family: system-ui, sans-serif;
    background: radial-gradient(circle at top, #0f172a, #020617);
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100vh;
    overflow: hidden;
  }

  .container {
    text-align: center;
    animation: fadeIn 1s ease;
  }

  h1 {
    font-size: 3rem;
    background: linear-gradient(90deg, #38bdf8, #6366f1);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .badge {
    margin-top: 1.5rem;
    padding: 0.5rem 1rem;
    border-radius: 999px;
    background: rgba(255,255,255,0.05);
    animation: float 3s infinite;
  }

  .stack {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    color: #94a3b8;
    font-size: 1rem;
    margin-top: 0.5rem;
  }

  .stack .item {
    display: flex;
    align-items: center;
    gap: 0.4rem;
  }

  .stack img {
    width: 20px;
    height: 20px;
    object-fit: contain;
  }

  .divider {
    opacity: 0.6;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes float {
    50% { transform: translateY(-10px); }
  }
</style>
</head>

<body>
  <div class="container">
    <h1>🚀 Job Portal API</h1>

    <p class="stack">
      <span class="item">
        <img src="https://hono.dev/images/logo.svg" alt="Hono" />
        Hono
      </span>
      <span class="divider">on</span>
      <span class="item">
        <img src="https://upload.wikimedia.org/wikipedia/commons/9/94/Cloudflare_Logo.png" alt="Cloudflare" />
        Cloudflare Edge
      </span>
    </p>

    <div class="badge">⚡ Fast • 🌍 Global • 🔐 Secure</div>
  </div>
</body>
</html>
`