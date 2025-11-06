<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Galería - Ganadería El Milagro</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100 min-h-screen flex flex-col">

  <header class="bg-green-800 text-white py-6 shadow-lg">
    <h1 class="text-3xl md:text-4xl font-bold text-center">
       Galería de Ganadería El Milagro
    </h1>
    <p class="text-center text-green-100 mt-2 text-lg">Conoce nuestras razas, maquinaria y equipo</p>
  </header>

  <main class="flex flex-wrap justify-center gap-6 p-8">

    <div class="relative group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300">
      <img src="https://i.pinimg.com/originals/e5/79/01/e57901f813294688ca0bf4f313e5c840.jpg" 
           alt="Holstein" 
           class="w-72 h-52 object-cover transform group-hover:scale-110 transition duration-500 cursor-pointer"
           onclick="abrirModal(this)">
      <div class="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center text-white text-xl font-semibold">
        Holstein
      </div>
    </div>

    <div class="relative group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300">
      <img src="https://lacarnedecipriano.com/blog/wp-content/uploads/2018/08/Angus-1024x768.jpg" 
           alt="Angus" 
           class="w-72 h-52 object-cover transform group-hover:scale-110 transition duration-500 cursor-pointer"
           onclick="abrirModal(this)">
      <div class="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center text-white text-xl font-semibold">
        Angus
      </div>
    </div>

    <div class="relative group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300">
      <img src="https://img.interempresas.net/fotos/1247952.jpeg" 
           alt="Cosechadora" 
           class="w-72 h-52 object-cover transform group-hover:scale-110 transition duration-500 cursor-pointer"
           onclick="abrirModal(this)">
      <div class="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center text-white text-xl font-semibold">
        Cosechadora
      </div>
    </div>

    <div class="relative group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300">
      <img src="https://i.pinimg.com/originals/18/30/93/18309303d6e4fea8e8876e584d24af46.jpg" 
           alt="Pardo Suizo" 
           class="w-72 h-52 object-cover transform group-hover:scale-110 transition duration-500 cursor-pointer"
           onclick="abrirModal(this)">
      <div class="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center text-white text-xl font-semibold">
        Tractor
      </div>
    </div>

    <div class="relative group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300">
      <img src="https://i0.wp.com/geneticatricolor.com/home/wp-content/uploads/18021-3X-HK-MR.-966-22PARALLEL22-Brahman-Rojo.jpeg?fit=400%2C267&ssl=1" 
           alt="Brahman" 
           class="w-72 h-52 object-cover transform group-hover:scale-110 transition duration-500 cursor-pointer"
           onclick="abrirModal(this)">
      <div class="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center text-white text-xl font-semibold">
        Brahman
      </div>
    </div>

    <div class="relative group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300">
      <img src="https://bichosdecampo.com/wp-content/uploads/2022/06/Vaquillona-3era-lactancia-2.jpeg" 
           alt="Sueca Roja" 
           class="w-72 h-52 object-cover transform group-hover:scale-110 transition duration-500 cursor-pointer"
           onclick="abrirModal(this)">
      <div class="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center text-white text-xl font-semibold">
        Sueca Roja
      </div>
    </div>
  </main>

  <div id="modal" class="fixed inset-0 bg-black bg-opacity-80 hidden justify-center items-center z-50">
    <span class="absolute top-8 right-10 text-white text-4xl font-bold cursor-pointer hover:text-green-300 transition" onclick="cerrarModal()">&times;</span>
    <img id="modalImg" src="" alt="" class="max-w-3xl w-11/12 rounded-lg shadow-2xl border-4 border-white animate-fadeIn">
  </div>

  <div class="text-center mb-10">
    <a href="{{ route('inicio') }}" class="bg-green-700 text-white py-3 px-8 rounded-full font-semibold shadow-md hover:bg-green-800 transition">
      ← Volver al Inicio
    </a>
  </div>

  <script>
    const modal = document.getElementById("modal");
    const modalImg = document.getElementById("modalImg");

    function abrirModal(img) {
      modal.classList.remove("hidden");
      modal.classList.add("flex");
      modalImg.src = img.src;
      modalImg.alt = img.alt;
    }

    function cerrarModal() {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
    }

    modal.addEventListener("click", (e) => {
      if (e.target === modal) cerrarModal();
    });
  </script>

  <style>
    @keyframes fadeIn {
      from { opacity: 0; transform: scale(0.95); }
      to { opacity: 1; transform: scale(1); }
    }
    .animate-fadeIn {
      animation: fadeIn 0.3s ease-in-out;
    }
  </style>
</body>
</html>
