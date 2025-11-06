<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Ganadería El Milagro</title>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  <link rel="stylesheet" href="{{ asset('css/styles.css') }}">
</head>
<body>

  <nav id="navbar">
    <div class="nav-container">
      <div class="logo">
        <i class="fas fa-cow"></i>
        Ganadería El Milagro
      </div>
      <ul class="nav-menu" id="navMenu">
        <li><a href="#inicio" class="nav-link">Inicio</a></li>
        <li><a href="#lecheras" class="nav-link">Razas Lecheras</a></li>
        <li><a href="#carne" class="nav-link">Razas de Carne</a></li>
        <li><a href="#maquinaria" class="nav-link">Maquinaria</a></li>
        <li><a href="#certificaciones" class="nav-link">Certificaciónes</a></li>
        <li><a href="{{ route('login') }}" class="nav-link">Agendar Cita</a></li>
        <li><a href="{{ route('galeria') }}" class="nav-link">Galería</a></li>

      </ul>
      <div class="menu-toggle" id="menuToggle">
        <i class="fas fa-bars"></i>
      </div>
    </div>
  </nav>

  <section class="hero" id="inicio">
    <div class="hero-content">
      <h1>¡Da el primer paso hacia tu propia ganadería!</h1>
      <p>¿No sabes por dónde comenzar? Nosotros te ayudamos.</p>
      <a href="#lecheras" class="btn">Ver Razas</a>
      <a href="#maquinaria" class="btn btn-secondary">Ver Maquinaria</a>
    </div>
  </section>

  <section class="about">
    <h2>¿Como podemos ayudarte?</h2>
    
    <div class="features">
      <div class="feature-card">
        <i class="fas fa-certificate"></i>
        <h3>Certificación y Registro</h3>
        <p>¿Conoces cuáles son los certificados y registros que garantizan la calidad de tu ganado?.</p>
      </div>
      <div class="feature-card">
        <i class="fas fa-dna"></i>
        <h3>Genética Superior</h3>
        <p>¿Desea conocer cuál es la raza lechera o de carne más adecuada para su producción?</p>
      </div>
      <div class="feature-card">
        <i class="fas fa-handshake"></i>
        <h3>Asesoría Personalizada</h3>
        <p>¿Tienes alguna duda sobre el campo o sobre tú ganado?</p>
      </div>
      <div class="feature-card">
        <i class="fas fa-truck"></i>
        <h3>Implementos Necesarios</h3>
        <p>¿No sabes qué implementos necesitas para tu ganadería?</p>
      </div>
    </div>
  </section>

  <section class="search-section"></section>

<section class="razas" id="lecheras">
        <div class="razas-container">
            <h2><i class="fas fa-glass-whiskey"></i> Razas Lecheras.</h2>
            <div class="razas-grid">
                <div class="raza-card" onclick="openModal('holstein')">
                    <img src="https://i.pinimg.com/originals/e5/79/01/e57901f813294688ca0bf4f313e5c840.jpg" alt="Holstein" class="raza-img">
                    <div class="raza-content">
                        <h3>Holstein</h3>
                        <p>La raza lechera más productiva del mundo, con excelente producción y adaptabilidad.</p>
                        <button class="btn">Ver más</button>
                    </div>
                </div>
                <div class="raza-card" onclick="openModal('jersey')">
                    <img src="https://image.jimcdn.com/app/cms/image/transf/none/path/s9bb5dd42cfdd8a34/image/i1e638d4ce3299ade/version/1391484200/image.jpg" alt="Jersey" class="raza-img">
                    <div class="raza-content">
                        <h3>Jersey</h3>
                        <p>Reconocida por su leche de alta calidad con mayor contenido de grasa y proteína.</p>
                        <button class="btn">Ver más</button>
                    </div>
                </div>
                <div class="raza-card" onclick="openModal('pardo')">
                    <img src="https://i.pinimg.com/originals/18/30/93/18309303d6e4fea8e8876e584d24af46.jpg" alt="Pardo Suizo" class="raza-img">
                    <div class="raza-content">
                        <h3>Pardo Suizo</h3>
                        <p>Excelente rusticidad, longevidad y producción equilibrada de leche de calidad.</p>
                        <button class="btn">Ver más</button>
                    </div>
                </div>
                <div class="raza-card" onclick="openModal('ayrshire')">
                    <img src="https://tse1.mm.bing.net/th/id/OIP.2yceybQ8r_fyPXpGEexcwQHaFj?cb=12ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3" alt="Ayrshire" class="raza-img">
                    <div class="raza-content">
                        <h3>Ayrshire</h3>
                        <p>Raza resistente con excelente producción lechera y adaptación a diversos climas.</p>
                        <button class="btn">Ver más</button>
                    </div>
                </div>
                <div class="raza-card" onclick="openModal('sueca')">
                    <img src="https://bichosdecampo.com/wp-content/uploads/2022/06/Vaquillona-3era-lactancia-2.jpeg" alt="Ayrshire" class="raza-img">
                    <div class="raza-content">
                        <h3>Sueca Roja</h3>
                        <p>La raza Sueca Roja fue creada en Suecia. Originalmente se fusionaron las razas Ayrshire y Shorthorn.</p>
                        <button class="btn">Ver más</button>
                    </div>
                </div>
                <div class="raza-card" onclick="openModal('guernsey')">
                    <img src="https://s3.amazonaws.com/static.realcaliforniamilk.com/media/assets/guernsey.jpg" alt="Ayrshire" class="raza-img">
                    <div class="raza-content">
                        <h3>Guernsey</h3>
                        <p>Esta raza se reproduce regularmente y es apta para muchos sistemas de producción lechera.</p>
                        <button class="btn">Ver más</button>
                    </div>
            </div>
        </div>
    </section>

    <section class="search-section"></section>

    <!-- Razas de Carne -->
    <section class="razas" id="carne" style="background: #f9f9f9;">
        <div class="razas-container">
            <h2><i class="fas fa-drumstick-bite"></i> Razas de Carne</h2>
            <div class="razas-grid">
                <div class="raza-card" onclick="openModal('angus')">
                    <img src="https://lacarnedecipriano.com/blog/wp-content/uploads/2018/08/Angus-1024x768.jpg" alt="Angus" class="raza-img">
                    <div class="raza-content">
                        <h3>Angus</h3>
                        <p>Carne premium de marmoleo excepcional, reconocida mundialmente por su calidad.</p>
                        <button class="btn">Ver más</button>
                    </div>
                </div>
                <div class="raza-card" onclick="openModal('charolais')">
                    <img src="https://th.bing.com/th/id/R.c4e5636f5260e8ab89e187129a74eb07?rik=uIy8%2bZRiekzCmw&riu=http%3a%2f%2f1.bp.blogspot.com%2f-Lkt5LquuFqs%2fTwRidEkVFCI%2fAAAAAAAAAB0%2fz2UaDAahw_w%2fs1600%2fHermoso%2bCharolais.jpg&ehk=faGluXpvi3vSx3Kt5bgMntBQOU4YaRrxY%2bJ0mcgoAEE%3d&risl=&pid=ImgRaw&r=0" alt="Charolais" class="raza-img">
                    <div class="raza-content">
                        <h3>Charolais</h3>
                        <p>Raza francesa de gran tamaño, excelente ganancia de peso y conformación muscular.</p>
                        <button class="btn">Ver más</button>
                    </div>
                </div>
                <div class="raza-card" onclick="openModal('limousin')">
                    <img src="https://th.bing.com/th/id/R.1e2a9401f71235432ba530cbabc05187?rik=cQeuIlhIGBKsPg&pid=ImgRaw&r=0" alt="Limousin" class="raza-img">
                    <div class="raza-content">
                        <h3>Limousin</h3>
                        <p>Alta eficiencia alimenticia y rendimiento en canal, carne magra de calidad superior.</p>
                        <button class="btn">Ver más</button>
                    </div>
                </div>
                <div class="raza-card" onclick="openModal('hereford')">
                    <img src="https://i.pinimg.com/originals/47/32/2b/47322b44a3fab3ef4b64ae79b0470a90.jpg" alt="Hereford" class="raza-img">
                    <div class="raza-content">
                        <h3>Hereford</h3>
                        <p>Rusticidad excepcional, fácil manejo y producción de carne de excelente sabor.</p>
                        <button class="btn">Ver más</button>
                    </div>
                </div>
                <div class="raza-card" onclick="openModal('simmental')">
                    <img src="https://www.ggi-spermex.de/asset/500/000359/Sisyphus_180561.jpg" alt="Hereford" class="raza-img">
                    <div class="raza-content">
                        <h3>Simmental</h3>
                        <p>La carne de la vaca Simmental se caracteriza sin duda por su alta calidad y por una presencia moderada de grasa.</p>
                        <button class="btn">Ver más</button>
                    </div>
                </div>
                <div class="raza-card" onclick="openModal('brahman')">
                    <img src="https://i0.wp.com/geneticatricolor.com/home/wp-content/uploads/18021-3X-HK-MR.-966-22PARALLEL22-Brahman-Rojo.jpeg?fit=400%2C267&ssl=1" alt="Hereford" class="raza-img">
                    <div class="raza-content">
                        <h3>Brahman Americano</h3>
                        <p>El ganado Brahman se ha criado para soportar condiciones de calor y sequía.</p>
                        <button class="btn">Ver más</button>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section class="search-section"></section>

    <section class="razas" id="maquinaria">
        <div class="razas-container">
            <h2><i class="fas fa-tractor"></i> Maquinaria e Implementos Agrícolas</h2>
            <p style="text-align: center; max-width: 800px; margin: 0 auto 3rem; color: #666; font-size: 1.1rem;">
                Ofrecemos equipos y maquinaria de última generación para optimizar sus operaciones ganaderas y agrícolas.
            </p>
            <div class="razas-grid">
                <div class="raza-card" onclick="openModal('Tractores')">
                    <img src="https://www.centraljerseyequipment.com/assets/Uploads/thumb-NewEquip.jpg" alt="Tractores" class="raza-img">
                    <div class="raza-content">
                        <h3>Tractores Agrícolas</h3>
                        <p>Un tractor agrícola sirve para realizar diversas tareas en el campo, como preparar la tierra para la siembra, sembrar, cosechar y transportar insumos y productos.</p>
                        <button class="btn">Ver más</button>
                    </div>
                </div>
                <div class="raza-card" onclick="openModal('Implementos')">
                    <img src="https://www.deere.com.mx/assets/images/region-2/products/drills/1705_138300_large_20607f6c9cfd867d4b412fab38b371a04dcb58d3.jpg" alt="Comederos" class="raza-img">
                    <div class="raza-content">
                        <h3>Implementos</h3>
                        <p>Los implementos de tractor agrícola son herramientas esenciales que facilitan diversas tareas en el campo..</p>
                        <button class="btn">Ver más</button>
                    </div>
                </div>
                <div class="raza-card" onclick="openModal('Cosechadoras')">
                    <img src="https://img.interempresas.net/fotos/1247952.jpeg" alt="Tanques" class="raza-img">
                    <div class="raza-content">
                        <h3>Cosechadoras</h3>
                        <p>Se utiliza para recolectar cultivos de manera eficiente, combinando varias funciones como el corte, la trilla y la limpieza del grano.</p>
                        <button class="btn">Ver más</button>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section class="search-section"></section>

  <section class="razas" id="certificaciones" style="background: #f9f9f9;">
        <div class="razas-container">
            <h2><i class="fas fa-award"></i> Certificaciónes</h2>
            <p style="text-align: center; max-width: 800px; margin: 0 auto 3rem; color: #666; font-size: 1.1rem;">
                Contamos con certificaciones que avalan la calidad y bienestar de nuestro ganado, asegurando prácticas sostenibles y responsables en todas nuestras operaciones.
            </p>
            <div class="razas-grid">
                <div class="raza-card">
                    <div class="raza-content">
                        <h3>Certificación de Bienestar Animal</h3>
                        <p>Asegura que nuestro ganado es tratado con respeto y cuidado, promoviendo su salud y bienestar.</p>
                    </div>
                </div>
                <div class="raza-card">
                    <div class="raza-content">
                        <h3>Certificación Sanitaria</h3>
                        <p>Garantiza que nuestro ganado cumple con los estándares sanitarios nacionales e internacionales.</p>
                    </div>
                </div>
                <div class="raza-card">
                    <div class="raza-content">
                        <h3>Certificación ISO 9001</h3>
                        <p>Demuestra nuestro compromiso con la calidad en todos los aspectos de nuestra operación ganadera.</p>
                    </div>
                </div>
    </section>

    <section class="search-section"></section>
        
  </section>

  <footer id="contacto">
    <div class="footer-container">
      <div class="footer-section">
        <h3>Ganadería El Milagro</h3>
        <p>Comprometidos con la excelencia en ganado bovino desde ayer.</p>
      </div>
      <div class="footer-section">
        <h3>Contacto</h3>
        <p><i class="fas fa-phone"></i> +52 4741275779</p>
        <p><i class="fas fa-envelope"></i> osvmartinez693@gmail.com</p>
      </div>
      <div class="footer-section">
        <h3>Enlaces Rápidos</h3>
        <a href="#lecheras">Razas Lecheras</a>
        <a href="#carne">Razas de Carne</a>
        <a href="#certificaciones">Certificaciónes</a>
        <a href="#contacto">Contacto</a>
        <a href="login.html">Citas</a>
        <a href="galeria.html">Galería</a>

      </div>
      <div class="footer-section">
        <h3>Horario de Atención</h3>
        <p>Lunes a Viernes: 8:00 - 18:00</p>
        <p>Sábado: 9:00 - 14:00</p>
        <p>Domingo: Cerrado</p>
      </div>
    </div>
    <div class="footer-bottom">
      <p>&copy; 2025 El Milagro.</p>
    </div>
  </footer>

  <a href="https://wa.me/524741275779?text=Hola,%20me%20interesa%20información%20sobre%20el%20campo" target="_blank" class="whatsapp-btn">
    <i class="fab fa-whatsapp"></i>
  </a>

  <div class="modal" id="modal">
    <div class="modal-content" id="modalContent">
      <span class="modal-close" onclick="closeModal()">&times;</span>
      <div id="modalBody"></div>
    </div>
  </div>

  <script src="{{ asset('js/script.js') }}"></script>
</body>
</html>
