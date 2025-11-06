const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});

const modal = document.getElementById("modal");
const modalBody = document.getElementById("modalBody");

const tractoresData = [
    {
        nombre: "John Deere 6155R",
        especificaciones: "Potencia: 155 CV, Transmisión AutoQuad Plus, Capacidad: 8000 kg",
        precio: "$2,800,000",
        imagen: "https://th.bing.com/th/id/R.19ace6d578dc8c212fdc599ff75c1c38?rik=hbgq4xxiX8hXXA&riu=http%3a%2f%2fich-landwirt.com%2fwp-content%2fuploads%2f2023%2f03%2f4wd_tractors-6155_r-john_deere3-1024x683.jpg&ehk=Py8RUtyBPd8S3dNx7Y9L8Jh4fT%2bl9dCQBnsyOFLvHDo%3d&risl=&pid=ImgRaw&r=0" 
    },
    {
        nombre: "Case IH Puma 185",
        especificaciones: "Potencia: 185 CV, Transmisión Full PowerShift, GPS integrado",
        precio: "$2,500,000",
        imagen: "https://cnhi-p-001-delivery.sitecorecontenthub.cloud/api/public/content/b2c79067f9aa47cca2d67b8bfc9d240a?v=0b0dc3bf&t=size1900"
    },
    {
        nombre: "New Holland T7.210",
        especificaciones: "Potencia: 210 CV, Transmisión Auto Command, Bajo consumo",
        precio: "$2,700,000",
        imagen: "https://cnhi-p-001-delivery.sitecorecontenthub.cloud/api/public/content/d2a2c32cf3d94fb487106131aeb2be16?v=fc7c1ce8&t=size1900"
    },
    {
        nombre: "Massey Ferguson 7720S",
        especificaciones: "Potencia: 200 CV, Transmisión Dyna-VT, Confort superior",
        precio: "$2,600,000",
        imagen: "https://www.lectura-specs.es/models/renamed/detail_max/tractores---traccion-4-ruedas-mf-7720-s-massey-ferguson.jpg"
    }
];
function generateTractorOptionsHTML() {
    let optionsHTML = '<div class="tractor-options-grid">';

    tractoresData.forEach(tractor => {
        optionsHTML += `
            <div class="tractor-item">
                <img src="${tractor.imagen}" alt="${tractor.nombre}" class="tractor-img">
                <h4>${tractor.nombre}</h4>
                <p><strong>Especificaciones:</strong> ${tractor.especificaciones}</p>
                <p class="tractor-price"><strong>Precio:</strong> ${tractor.precio}</p>
            </div>
        `;
    });
    optionsHTML += '</div>';
    return optionsHTML;
}

const implementosData = [
    {
        nombre: "Rastra de Discos John Deere DH1610",
        especificaciones: "Ancho de trabajo: 3.5 m, Número de discos: 24, Tipo: Montada, Peso: 1,200 kg",
        precio: "$180,000",
        imagen: "https://www.deere.com/assets/images/region-3/products/tillage-equipment/disks-harrows/rastra_670_estudio_large_1294e60228d71a8d7330ce403081f55a4b5e3c6e.png"
    },
    {
        nombre: "Arado de Vertedera Kverneland 150 S",
        especificaciones: "Número de cuerpos: 4, Profundidad de trabajo: 35 cm, Ancho regulable, Requiere: 120 CV",
        precio: "$230,000",
        imagen: "https://dercomaq-api.s3.amazonaws.com/images/models/2022-06-23-KV-150S-studio-white-jpg-g19k79oddt.jpg"
    },
    {
        nombre: "Sembradora Neumática Amazone AD-P 303",
        especificaciones: "Ancho de trabajo: 3 m, Capacidad tolva: 1,500 L, Control electrónico, Dosis variable",
        precio: "$450,000",
        imagen: "https://www.lectura-specs.fr/models/renamed/detail_max_retina/semoirs-ad-p-303-spezial-amalog--amazone(4).jpg"
    },
    {
        nombre: "Aspersora de Barras Hardi Master 1200",
        especificaciones: "Capacidad: 1200 L, Ancho de aspersión: 18 m, Bomba de diafragma, Control hidráulico",
        precio: "$320,000",
        imagen: "https://agroadventure.com.br/wp-content/uploads/elementor/thumbs/RAM-300L-M10-1-qxwrdvywoic50yspfzdv4815v6dq0k6z7bxc1qyn8w.png"
    },
    {
        nombre: "Cultivadora de Muelles Great Plains 8333",
        especificaciones: "Ancho de trabajo: 10 m, Profundidad ajustable, Sistema de nivelación trasera",
        precio: "$390,000",
        imagen: "https://img.agriexpo.online/es/images_ag/photo-mg/169154-19072776.jpg"
    }
];
function generateImplementosOptionsHTML() {
    let optionsHTML = '<div class="tractor-options-grid">';

    implementosData.forEach(implemento => {
        optionsHTML += `
            <div class="tractor-item">
                <img src="${implemento.imagen}" alt="${implemento.nombre}" class="implemento-img">
                <h4>${implemento.nombre}</h4>
                <p><strong>Especificaciones:</strong> ${implemento.especificaciones}</p>
                <p class="implemento-price"><strong>Precio:</strong> ${implemento.precio}</p>
            </div>
        `;
    });

    optionsHTML += '</div>';
    return optionsHTML;
}

const cosechadorasData = [
    {
        nombre: "John Deere S780",
        especificaciones: "Motor: 13.5 L PowerTech, Potencia: 473 CV, Tolva: 14,100 L, Transmisión ProDrive",
        precio: 9200000,
        imagen: "https://photos.machinefinder.com/37/6652237/39973290_large_98222.jpg",
        cabezales: [
            { tipo: "Maíz", descripcion: "12 surcos, sistema StalkMaster, ancho de 9 m", precio: 450000 },
            { tipo: "Trigo", descripcion: "Corte flexible de 10.7 m, sistema HydraFlex", precio: 380000 },
            { tipo: "Girasol", descripcion: "Cabezal especial SunStar 8 surcos", precio: 320000 }
        ]
    },
    {
        nombre: "Case IH Axial-Flow 8250",
        especificaciones: "Motor: FPT Cursor 13, Potencia: 480 CV, Tolva: 14,400 L, Rotor Axial",
        precio: 8900000,
        imagen: "https://www.technikboerse.com/bilder/maehdrescher/case-ih/axial-flow-8250/49006784/8172353/case-ih-axial-flow-8250-926b8a8d-8172353-01_800x600.jpg",
        cabezales: [
            { tipo: "Maíz", descripcion: "16 surcos, alimentación continua, ancho 12 m", precio: 500000 },
            { tipo: "Trigo", descripcion: "Plataforma de 10.6 m, cuchilla doble, ajuste hidráulico", precio: 400000 }
        ]
    },
    {
        nombre: "New Holland CR9.90",
        especificaciones: "Motor: Cursor 13, Potencia: 591 CV, Tolva: 14,500 L, Sistema Twin Rotor",
        precio: 9700000,
        imagen: "https://www-ironplanet.s3-us-west-2.amazonaws.com/i/17184/985/21120d21-3759-47f4-bded-d5662669eca6-hr.jpg",
        cabezales: [
            { tipo: "Maíz", descripcion: "Cabezal CornMaster 12 surcos", precio: 470000 },
            { tipo: "Trigo", descripcion: "Cabezal Varifeed 10.7 m", precio: 420000 },
            { tipo: "Soja", descripcion: "Cabezal Draper de 10.6 m", precio: 390000 }
        ]
    }
];


function generateCosechadorasOptionsHTML() {
    let optionsHTML = '<div class="tractor-options-grid">';

    cosechadorasData.forEach((cosechadora, index) => {
        optionsHTML += `
            <div class="tractor-item">
                <img src="${cosechadora.imagen}" alt="${cosechadora.nombre}" class="cosechadora-img">
                <h4>${cosechadora.nombre}</h4>
                <p><strong>Especificaciones:</strong> ${cosechadora.especificaciones}</p>
                <p id="precio-base-${index}" class="cosechadora-price">
                    <strong>Precio base:</strong> $${cosechadora.precio.toLocaleString()}
                </p>

                <label for="cabezal-${index}"><strong>Seleccionar cabezal:</strong></label>
                <select id="cabezal-${index}" onchange="mostrarDescripcionCabezal(${index})">
                    <option value="">-- Selecciona un cabezal --</option>
                    ${cosechadora.cabezales.map((c, i) => `<option value="${i}">${c.tipo}</option>`).join('')}
                </select>

                <p id="desc-cabezal-${index}" class="descripcion-cabezal"></p>

                <p id="precio-total-${index}" class="precio-total"><strong>Total:</strong> $${cosechadora.precio.toLocaleString()}</p>
            </div>
        `;
    });

    optionsHTML += '</div>';
    return optionsHTML;
}

function mostrarDescripcionCabezal(index) {
    const select = document.getElementById(`cabezal-${index}`);
    const descripcionP = document.getElementById(`desc-cabezal-${index}`);
    const totalP = document.getElementById(`precio-total-${index}`);
    const cosechadora = cosechadorasData[index];
    const selectedIndex = select.value;

    if (selectedIndex === "") {
        descripcionP.innerText = "";
        totalP.innerHTML = `<strong>Total:</strong> $${cosechadora.precio.toLocaleString()}`;
    } else {
        const cabezal = cosechadora.cabezales[selectedIndex];
        const total = cosechadora.precio + cabezal.precio;
        descripcionP.innerHTML = `<strong>${cabezal.tipo}:</strong> ${cabezal.descripcion} <br><strong>Precio cabezal:</strong> $${cabezal.precio.toLocaleString()}`;
        totalP.innerHTML = `<strong>Total:</strong> $${total.toLocaleString()}`;
    }
}


function openModal(id) {
  modal.classList.add("active");
  modalBody.innerHTML = `<h3>Cargando información...</h3>`;

  const info = {
    holstein: {
      title: "<h1>Holstein</h1>",
      text: `
      <h2>Características principales de la raza Holstein</h2>
      <ul>
        <li><b>Origen:</b> Países Bajos.</li>
        <li><b>Tipo:</b> Raza lechera.</li>
        <li><b>Color:</b> Blanco con manchas negras.</li>
        <li><b>Presencia de cuernos:</b> Generalmente con cuernos cortos o sin ellos.</li>
        <li><b>Altura promedio:</b>
          <ul>
            <li>Machos: 150–160 cm.</li>
            <li>Hembras: 140–150 cm.</li>
          </ul>
        </li>
        <li><b>Peso promedio:</b>
          <ul>
            <li>Machos: 900–1200 kg.</li>
            <li>Hembras: 580–700 kg.</li>
          </ul>
        </li>
        <li><b>Producción de leche:</b> Muy alta, de 7,000 a 12,000 litros por lactancia.</li>
        <li><b>Temperamento:</b> Activo y manejable.</li>
        <li><b>Adaptabilidad:</b> Buena en climas templados con manejo intensivo.</li>
        <li><b>Uso principal:</b> Producción intensiva de leche.</li>
        <li><b>Precio promedio:</b> $40,000 a $90,000 pesos Méxicanos por ejemplar.</li>
      </ul>
      `},

    jersey: {
      title: "<h1>Jersey</h1>",
      text:`
    <h2>Características principales de la raza Jersey</h2>
    <ul>
      <li><b>Origen:</b> Isla de Jersey, entre Inglaterra y Francia.</li>
      <li><b>Tipo:</b> Raza lechera.</li>
      <li><b>Color:</b> Marrón claro a oscuro, con hocico negro.</li>
      <li><b>Presencia de cuernos:</b> Pequeños, a menudo desmochados.</li>
      <li><b>Altura promedio:</b> 115–125 cm.</li>
      <li><b>Peso promedio:</b>
        <ul>
          <li>Machos: 600–700 kg.</li>
          <li>Hembras: 350–450 kg.</li>
        </ul>
      </li>
      <li><b>Producción de leche:</b> 4,000–6,000 litros por lactancia, con alto contenido de grasa y proteína.</li>
      <li><b>Temperamento:</b> Dócil y curioso.</li>
      <li><b>Adaptabilidad:</b> Excelente en climas cálidos y fríos.</li>
      <li><b>Uso principal:</b> Producción de leche con alto contenido de grasa para mantequilla y queso.</li>
      <li><b>Precio promedio:</b> $35,000 a $65,000 pesos Méxicanos por ejemplar.</li>
    </ul>`},

    pardo:{
      title:'<h1>Pardo suizo</h1>',
      text: `
    <h2>Características principales de la raza Pardo Suizo</h2>
    <ul>
      <li><b>Origen:</b> Suiza.</li>
      <li><b>Tipo:</b> Doble propósito leche y carne.</li>
      <li><b>Color:</b> Marrón claro a gris oscuro.</li>
      <li><b>Presencia de cuernos:</b> Generalmente con cuernos cortos.</li>
      <li><b>Altura promedio:</b> 140–155 cm.</li>
      <li><b>Peso promedio:</b>
        <ul>
          <li>Machos: 900–1200 kg.</li>
          <li>Hembras: 600–700 kg.</li>
        </ul>
      </li>
      <li><b>Producción de leche:</b> 6,000–9,000 litros por lactancia.</li>
      <li><b>Carne:</b> Buena calidad, magra y sabrosa.</li>
      <li><b>Temperamento:</b> Tranquilo y resistente.</li>
      <li><b>Adaptabilidad:</b> Muy buena en terrenos montañosos y climas variados.</li>
      <li><b>Uso principal:</b> Producción mixta de leche y carne.</li>
      <li><b>Precio promedio:</b> $45,000 a $80,000 pesos Méxicanos por ejemplar.</li>
    </ul>
    ` },

    ayrshire:{
      title: '<h1>Ayrshire</h1>',
      text: `
    <h2>Características principales de la raza Ayrshire</h2>
    <ul>
    <li><b>Origen:</b> Escocia.</li>
    <li><b>Tipo:</b> Raza lechera.</li>
    <li><b>Color:</b> Rojo y blanco.</li>
    <li><b>Presencia de cuernos:</b> Generalmente con cuernos finos y medianos.</li>
    <li><b>Altura promedio:</b> 125–135 cm.</li>
    <li><b>Peso promedio:</b>
      <ul>
        <li>Machos: 700–900 kg.</li>
        <li>Hembras: 450–600 kg.</li>
      </ul>
    </li>
    <li><b>Producción de leche:</b> 6,000–8,000 litros por lactancia.</li>
    <li><b>Temperamento:</b> Activo, resistente y fácil de manejar.</li>
    <li><b>Adaptabilidad:</b> Ideal para pastoreo en climas húmedos y fríos.</li>
    <li><b>Uso principal:</b> Producción de leche de buena calidad y contenido graso.</li>
    <li><b>Precio promedio:</b> $35,000 a $60,000 pesos Méxicanos por ejemplar.</li>
    </ul>`},

    sueca: {
      title: '<h1>Sueca Roja</h1>',
      text: `
    <h2>Características principales de la raza Sueca roja</h2>
    <ul>
      <li><b>Origen:</b> Suecia.</li>
      <li><b>Tipo:</b> Raza lechera.</li>
      <li><b>Color:</b> Rojo con manchas blancas.</li>
      <li><b>Presencia de cuernos:</b> Con cuernos pequeños.</li>
      <li><b>Altura promedio:</b>
        <ul>
          <li>Machos: 140–150 cm.</li>
          <li>Hembras: 130–140 cm.</li>
        </ul>
      </li>
      <li><b>Peso promedio:</b>
        <ul>
          <li>Machos: 800–1000 kg.</li>
          <li>Hembras: 500–650 kg.</li>
        </ul>
      </li>
      <li><b>Conformación corporal:</b> Compacta y bien estructurada para la producción lechera.</li>
      <li><b>Leche:</b> Alta producción con buen contenido de grasa y proteína.</li>
      <li><b>Temperamento:</b> Tranquilo y fácil de manejar.</li>
      <li><b>Fertilidad:</b> Alta, con partos regulares y buena salud reproductiva.</li>
      <li><b>Adaptabilidad:</b> Excelente en climas fríos y templados.</li>
      <li><b>Uso principal:</b> Producción de leche de alta calidad.</li>
      <li><b>Precio promedio:</b> $35,000 a $60,000 pesos Méxicanos por ejemplar.</li>
    </ul>
    `},

    guernsey:{
      title: '<h1>Guernsey</h1>',
      text:  `
    <h2>Características principales de la raza Guernsey</h2>
    <ul>
      <li><b>Origen:</b> Isla de Guernsey.</li>
      <li><b>Tipo:</b> Raza lechera.</li>
      <li><b>Color:</b> Rojo dorado con manchas blancas.</li>
      <li><b>Presencia de cuernos:</b> Con cuernos cortos.</li>
      <li><b>Altura promedio:</b>
        <ul>
          <li>Machos: 140–150 cm.</li>
          <li>Hembras: 125–135 cm.</li>
        </ul>
      </li>
      <li><b>Peso promedio:</b>
        <ul>
          <li>Machos: 700–900 kg.</li>
          <li>Hembras: 450–600 kg.</li>
        </ul>
      </li>
      <li><b>Conformación corporal:</b> Fina, con estructura lechera bien desarrollada.</li>
      <li><b>Leche:</b> Rica en grasa y beta-caroteno, con color amarillento característico.</li>
      <li><b>Temperamento:</b> Muy dócil y amigable.</li>
      <li><b>Fertilidad:</b> Buena, con partos fáciles.</li>
      <li><b>Adaptabilidad:</b> Se adapta bien a climas templados.</li>
      <li><b>Uso principal:</b> Producción de leche de alta calidad y contenido graso.</li>
      <li><b>Precio promedio:</b> $40,000 a $70,000 pesos Méxicanos por ejemplar.</li>
    </ul>`},

    angus: {
        title: '<h1>Angus</h1>',
        text: `
        <h2>Características principales de la raza Angus:</h2>
        <ul>
            <li><b>Origen:</b> Escocia.</li>
            <li><b>Tipo:</b> Raza de carne.</li>
            <li><b>Color:</b> Negro sólido.</li>
            <li><b>Presencia de cuernos:</b> Naturalmente no tienen presencia de cuernos.</li>
            <li><b>Altura promedio:</b>
              <ul>
                <li>Machos: 135–145 cm a la cruz.</li>
                <li>Hembras: 120–130 cm a la cruz.</li>
              </ul>
            </li>
            <li><b>Peso promedio:</b>
              <ul>
                <li>Machos adultos: 800–1000 kg.</li>
                <li>Hembras adultas: 500–650 kg.</li>
              </ul>
            </li>
            <li><b>Conformación corporal:</b> Musculosa, compacta, con espalda y grupa anchas.</li>
            <li><b>Carne:</b> Excelente marmoleo, muy jugosa, suave y con sabor destacado.</li>
            <li><b>Temperamento:</b> Dócil y fácil de manejar.</li>
            <li><b>Fertilidad:</b> Alta, con partos fáciles y buena capacidad maternal.</li>
            <li><b>Adaptabilidad:</b> Se adapta bien a climas fríos, templados y variados sistemas de producción.</li>
            <li><b>Uso principal:</b> Producción de carne de alta calidad.</li>
            <li><b>Precio Estimado por Kilo (MXN - Peso Vivo):</b>
              <ul>
                <li>Toro de Desecho: $55.00 – $80.00/kg</li>
                <li>Toro Semental de Alta Genética: $45,000 - $150,000 pesos Méxicanos por ejemplar. </li>
              </ul>
            </li>
        </ul>`},

        charolais:{
        title: '<h1>Charolais</h1>',
        text: `
        <h2>Características principales de la raza Charolais</h2>
        <ul>
            <li><b>Origen:</b> Francia.</li>
            <li><b>Tipo:</b> Raza de carne.</li>
            <li><b>Color:</b> Blanco o crema.</li>
            <li><b>Presencia de cuernos:</b> Con o sin cuernos según su línea genética.</li>
            <li><b>Altura promedio:</b> 145–160 cm.</li>
            <li><b>Peso promedio:</b>
              <ul>
                <li>Machos: 1000–1200 kg.</li>
                <li>Hembras: 700–900 kg.</li>
              </ul>
            </li>
            <li><b>Conformación corporal:</b> Robusta, musculosa, con gran masa corporal.</li>
            <li><b>Carne:</b> De alta calidad, magra y con bajo contenido de grasa.</li>
            <li><b>Temperamento:</b> Tranquilo pero vigoroso.</li>
            <li><b>Adaptabilidad:</b> Excelente en pasturas amplias y climas templados.</li>
            <li><b>Uso principal:</b> Producción de carne de alto rendimiento.</li>
            <li><b>Precio Estimado por Kilo (MXN - Peso Vivo):</b>
              <ul>
                <li>Toro de Desecho: $55.00 – $80.00/kg</li>
                <li>Toro Semental de Alta Genética: $50,000 - $180,000 pesos Méxicanos por ejemplar. </li>
              </ul>
            </li>
        </ul>`},

        limousin:{
        title: '<h1>Limousin</h1>',
        text:`
        <h2>Características principales de la raza Limousin</h2>
        <ul>
            <li><b>Origen:</b> Francia.</li>
            <li><b>Tipo:</b> Raza de carne.</li>
            <li><b>Color:</b> Marrón dorado uniforme.</li>
            <li><b>Presencia de cuernos:</b> Tradicionalmente con cuernos; existen líneas sin cuernos.</li>
            <li><b>Altura promedio:</b> 135–150 cm.</li>
            <li><b>Peso promedio:</b>
              <ul>
                <li>Machos: 950–1100 kg.</li>
                <li>Hembras: 600–700 kg.</li>
              </ul>
            </li>
            <li><b>Conformación corporal:</b> Fuerte, musculosa y de gran rendimiento cárnico.</li>
            <li><b>Carne:</b> Tierna, magra y de excelente calidad.</li>
            <li><b>Temperamento:</b> Activo y enérgico.</li>
            <li><b>Adaptabilidad:</b> Muy buena a climas templados y terrenos difíciles.</li>
            <li><b>Uso principal:</b> Producción de carne magra de alta calidad.</li>
            <li><b>Precio Estimado por Kilo (MXN - Peso Vivo):</b>
              <ul>
                <li>Toro de Desecho: $55.00 – $80.00/kg</li>
                <li>Toro Semental de Alta Genética: $40,000 - $120,000 pesos Méxicanos por ejemplar. </li>
              </ul>
            </li>
        </ul>`},
        
        hereford:{
        title: '<h1>Hereford</h1>',
        text: `
        <h2>Características principales de la raza Hereford</h2>
        <ul>
            <li><b>Origen:</b> Inglaterra.</li>
            <li><b>Tipo:</b> Raza de carne.</li>
            <li><b>Color:</b> Rojo con cara, pecho y vientre blancos.</li>
            <li><b>Presencia de cuernos:</b> Tradicionalmente con cuernos; existen líneas sin cuernos.</li>
            <li><b>Altura promedio:</b> 135–150 cm.</li>
            <li><b>Peso promedio:</b>
              <ul>
                <li>Machos: 850–1100 kg.</li>
                <li>Hembras: 550–700 kg.</li>
              </ul>
            </li>
            <li><b>Conformación corporal:</b> Compacta, ancha y bien musculada.</li>
            <li><b>Carne:</b> Jugosa, con buen marmoleo y sabor.</li>
            <li><b>Temperamento:</b> Dócil y manejable.</li>
            <li><b>Adaptabilidad:</b> Excelente en climas variados, especialmente templados y fríos.</li>
            <li><b>Uso principal:</b> Producción de carne de alta calidad.</li>
            <li><b>Precio Estimado por Kilo (MXN - Peso Vivo):</b>
              <ul>
                <li>Toro de Desecho: $55.00 – $80.00/kg</li>
                <li>Toro Semental de Alta Genética: $40,000 - $100,000 pesos Méxicanos por ejemplar. </li>
              </ul>
            </li>
        </ul>
        `},

        simmental:{
        title: '<h1>Simmental</h1>',
        text: 	`
        <h2>Características principales de la raza Simmental</h2>
        <ul>
            <li><b>Origen:</b> Suiza.</li>
            <li><b>Tipo:</b> Doble propósito (carne y leche).</li>
            <li><b>Color:</b> Rojo y blanco, con cara blanca característica.</li>
            <li><b>Presencia de cuernos:</b> Con cuernos, aunque existen líneas mochas.</li>
            <li><b>Altura promedio:</b> 
              <ul>
                <li>Machos: 145–160 cm.</li>
                <li>Hembras: 135–145 cm.</li>
              </ul>
            </li>
            <li><b>Peso promedio:</b>
              <ul>
                <li>Machos: 900–1200 kg.</li>
                <li>Hembras: 600–800 kg.</li>
              </ul>
            </li>
            <li><b>Conformación corporal:</b> Robusta, musculosa y de gran tamaño.</li>
            <li><b>Carne:</b> Excelente calidad, jugosa y con buen marmoleo.</li>
            <li><b>Temperamento:</b> Dócil y manejable.</li>
            <li><b>Fertilidad:</b> Buena, con partos fáciles y gran capacidad materna.</li>
            <li><b>Adaptabilidad:</b> Se adapta bien a climas templados y fríos.</li>
            <li><b>Uso principal:</b> Producción combinada de leche y carne de alta calidad.</li>
            <li><b>Precio Estimado por Kilo (MXN - Peso Vivo):</b>
              <ul>
                <li>Toro de Desecho: $55.00 – $80.00/kg</li>
                <li>Toro Semental de Alta Genética: $45,000 - $130,000 pesos Méxicanos por ejemplar. </li>
              </ul>
            </li>
        </ul>
        `},

        brahman:{
        title: '<h1>Brahman</h1>',
        text: `
        <h2>Características principales de la raza Brahman americano</h2>
        <ul>
            <li><b>Origen:</b> Estados Unidos, a partir de razas Cebú originarias de la India.</li>
            <li><b>Tipo:</b> Doble propósito carne y leche.</li>
            <li><b>Color:</b> Blanco, gris claro o rojo.</li>
            <li><b>Presencia de cuernos:</b> Generalmente con cuernos, aunque existen variedades mochas.</li>
            <li><b>Altura promedio:</b> 
              <ul>
                <li>Machos: 145–155 cm.</li>
                <li>Hembras: 130–140 cm.</li>
              </ul>
            </li>
            <li><b>Peso promedio:</b> 
              <ul>
                <li>Machos: 800–1100 kg.</li>
                <li>Hembras: 500–700 kg.</li>
              </ul>
            </li>
            <li><b>Conformación corporal:</b> Musculosa, con papada y joroba pronunciada sobre el lomo.</li>
            <li><b>Carne:</b> Magra y de buena calidad, muy apreciada en zonas tropicales.</li>
            <li><b>Temperamento:</b> Tranquilo, aunque puede mostrarse reservado.</li>
            <li><b>Fertilidad:</b> Alta, con buena longevidad reproductiva.</li>
            <li><b>Adaptabilidad:</b> Excelente en climas cálidos y húmedos, resistente a parásitos.</li>
            <li><b>Uso principal:</b> Producción de carne y mejoramiento genético en zonas tropicales.</li>
            <li><b>Precio Estimado por Kilo (MXN - Peso Vivo):</b>
              <ul>
                <li>Toro de Desecho: $55.00 – $80.00/kg</li>
                <li>Toro Semental de Alta Genética: $35,000 - $100,000 pesos Mexicanos por ejemplar. </li>
              </ul>
            </li>
        </ul>
        `},

    'Tractores': {
      title: '<h1>Tractores Agrícolas</h1>',
      text: `
      <h2>Especificaciones y Precios</h2>
      ${generateTractorOptionsHTML()}
      `},

          'Implementos': {
      title: '<h1>Implementos para el manejo de la Tierra</h1>',
      text: `
      <h2>Especificaciones y Precios</h2>
      ${generateImplementosOptionsHTML()}
      `},

      'Cosechadoras': {
      title: '<h1>Cosechadoras</h1>',
      text: `
      <h2>Especificaciones y Precios</h2>
      ${generateCosechadorasOptionsHTML()}
      `}

  }

  const breed = info[id];
  if (breed) {
    modalBody.innerHTML = `
      <h3>${breed.title}</h3>
      ${breed.text}
    `;
  }
}
function closeModal() {
  modal.classList.remove("active");
}
