<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Citas - Ganadería El Milagro</title>
  <link rel="stylesheet" href="styles.css">
  <style>
    body {
      background: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)),
      url('https://i.pinimg.com/1200x/66/ba/d4/66bad4ac1ee5cf9aeb5f6d3c0a89b74f.jpg') center/cover no-repeat;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
      color: white;
    }

    .login-container {
      background: rgba(255, 255, 255, 0.9);
      padding: 2rem;
      border-radius: 15px;
      width: 100%;
      max-width: 400px;
      text-align: center;
      color: #333;
      box-shadow: 0 8px 25px rgba(0,0,0,0.3);
    }

    .login-container h2 {
      color: #2d5016;
      margin-bottom: 1rem;
    }

    input, select {
      width: 100%;
      padding: 0.8rem;
      margin: 0.5rem 0;
      border: 1px solid #ccc;
      border-radius: 8px;
      font-size: 1rem;
    }

    button {
      width: 100%;
      padding: 0.8rem;
      background-color: #6b8e23;
      border: none;
      color: white;
      border-radius: 50px;
      cursor: pointer;
      font-weight: bold;
      margin-top: 1rem;
      transition: 0.3s;
    }

    button:hover {
      background-color: #556b2f;
    }

    .register-link {
      margin-top: 1rem;
      display: block;
      color: #2d5016;
      text-decoration: none;
    }

    .register-link:hover {
      text-decoration: underline;
    }
  </style>
</head>
<body>

  <div class="login-container">
    <h2>Iniciar Sesión / Registrar</h2>
    <form id="loginForm">
      <input type="text" placeholder="Nombre completo" required>
      <input type="email" placeholder="Correo electrónico" required>
      <input type="password" placeholder="Contraseña" required>
      
      <select required>
        <option value="">Selecciona el tipo de cita</option>
        <option value="compra">Cita de Compra</option>
        <option value="veterinario">Cita con el Veterinario</option>
      </select>

      <input type="date" required>
      <input type="time" required>
      <button type="submit">Agendar Cita</button>
    </form>

    <a href="{{ route('inicio') }}" class="register-link">← Volver al inicio</a>
  </div>

  <script>
    document.getElementById("loginForm").addEventListener("submit", function(e){
      e.preventDefault();
      alert("✅ Cita agendada correctamente. Nos pondremos en contacto contigo por correo.");
      window.location.href = "{{ route('inicio') }}";
    });
  </script>
</body>
</html>
