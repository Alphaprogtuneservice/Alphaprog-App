const vehicles = [
  { brand: 'Audi', model: 'A3 8V', engine: '2.0 TDI 150', ecu: 'Bosch EDC17C64', protocol: 'OBD / Bench', stock: '150ch / 340Nm', tuned: '190ch / 420Nm' },
  { brand: 'Audi', model: 'S3 8V', engine: '2.0 TFSI 310', ecu: 'Bosch MED17.1.62', protocol: 'OBD', stock: '310ch / 400Nm', tuned: '370ch / 500Nm' },
  { brand: 'BMW', model: '330d F30', engine: '3.0d 258', ecu: 'Bosch EDC17C50', protocol: 'OBD / Bench', stock: '258ch / 560Nm', tuned: '320ch / 680Nm' },
  { brand: 'BMW', model: 'M140i', engine: '3.0 B58 340', ecu: 'Bosch MG1CS003', protocol: 'Bench / Boot unlock', stock: '340ch / 500Nm', tuned: '420ch / 620Nm' },
  { brand: 'Mercedes', model: 'A220 CDI', engine: '2.2 CDI 170', ecu: 'Delphi CRD3', protocol: 'Bench', stock: '170ch / 350Nm', tuned: '205ch / 430Nm' },
  { brand: 'Mercedes', model: 'C43 AMG', engine: '3.0 BiTurbo 390', ecu: 'Bosch MED17.7.5', protocol: 'OBD / Bench', stock: '390ch / 520Nm', tuned: '450ch / 620Nm' },
  { brand: 'Volkswagen', model: 'Golf 7 GTD', engine: '2.0 TDI 184', ecu: 'Bosch EDC17C64', protocol: 'OBD', stock: '184ch / 380Nm', tuned: '225ch / 460Nm' },
  { brand: 'Volkswagen', model: 'Golf 7R', engine: '2.0 TSI 300', ecu: 'Bosch MED17.5.25', protocol: 'OBD / Bench', stock: '300ch / 380Nm', tuned: '360ch / 480Nm' },
  { brand: 'Peugeot', model: '308 GT', engine: '1.6 THP 225', ecu: 'Bosch MED17.4.4', protocol: 'OBD', stock: '225ch / 300Nm', tuned: '275ch / 390Nm' },
  { brand: 'Renault', model: 'Mégane 4 RS', engine: '1.8 TCe 300', ecu: 'Hitachi BED501', protocol: 'OBD / Bench', stock: '300ch / 420Nm', tuned: '345ch / 500Nm' },
  { brand: 'Porsche', model: '991.2 Carrera', engine: '3.0 Turbo 370', ecu: 'Bosch MEVD17.2', protocol: 'Bench / Boot', stock: '370ch / 450Nm', tuned: '460ch / 620Nm' },
  { brand: 'Ford', model: 'Focus ST', engine: '2.3 EcoBoost 280', ecu: 'Bosch MG1CS016', protocol: 'Bench', stock: '280ch / 420Nm', tuned: '330ch / 520Nm' }
];

const ecuCatalog = [
  ['Bosch EDC15/16', 'Diesel ancienne génération', 'OBD/BDM selon version'],
  ['Bosch EDC17', 'Diesel Euro5/6', 'OBD/Bench/Boot'],
  ['Bosch MED17', 'Essence injection directe', 'OBD/Bench'],
  ['Bosch MG1', 'Nouvelle génération essence/diesel', 'Bench/Boot + patch'],
  ['Bosch MD1', 'Diesel dernière génération', 'Bench/Boot'],
  ['Siemens/Continental SID', 'PSA/Ford/Renault', 'OBD/Bench'],
  ['Delphi DCM/CRD', 'Multi-marques diesel', 'Bench/Boot'],
  ['Denso Gen2/3', 'Toyota/Mazda/Subaru', 'OBD/Bench'],
  ['ZF8HP TCU', 'BMW/Audi/Jaguar', 'OBD/Bench selon boîte'],
  ['DQ250/DQ381 DSG', 'VW Group', 'OBD'],
  ['TCM Mercedes VGS', 'Boîtes auto Mercedes', 'Bench spécialisé'],
  ['Aisin TCU', 'Toyota/Volvo', 'Bench/Boot selon hardware']
];

const body = document.getElementById('vehicleTableBody');
const filterBrand = document.getElementById('filterBrand');
const filterModel = document.getElementById('filterModel');
const brandSelect = document.getElementById('brandSelect');
const modelSelect = document.getElementById('modelSelect');
const ecuGrid = document.getElementById('ecuGrid');

function renderVehicles(list) {
  body.innerHTML = list
    .map(
      (v) => `<tr>
        <td>${v.brand}</td>
        <td>${v.model}</td>
        <td>${v.engine}</td>
        <td>${v.ecu}</td>
        <td>${v.protocol}</td>
        <td>${v.stock}</td>
        <td>${v.tuned}</td>
      </tr>`
    )
    .join('');
}

function initBrands() {
  const brands = [...new Set(vehicles.map((v) => v.brand))].sort();
  brands.forEach((brand) => {
    const opt1 = new Option(brand, brand);
    filterBrand.add(opt1);
    const opt2 = new Option(brand, brand);
    brandSelect.add(opt2);
  });
}

function updateModelsByBrand() {
  const selected = brandSelect.value;
  modelSelect.innerHTML = '';
  if (!selected) {
    modelSelect.add(new Option('Sélectionner la marque d\'abord', ''));
    return;
  }
  const models = vehicles.filter((v) => v.brand === selected).map((v) => v.model);
  [...new Set(models)].forEach((m) => modelSelect.add(new Option(m, m)));
}

function applyFilters() {
  const selectedBrand = filterBrand.value;
  const keyword = filterModel.value.trim().toLowerCase();
  const filtered = vehicles.filter((v) => {
    const brandMatch = selectedBrand === 'all' || v.brand === selectedBrand;
    const modelMatch = v.model.toLowerCase().includes(keyword);
    return brandMatch && modelMatch;
  });
  renderVehicles(filtered);
}

function renderEcuCatalog() {
  ecuGrid.innerHTML = ecuCatalog
    .map(
      ([name, scope, access]) => `<article class="card">
        <h4>${name}</h4>
        <p>${scope}</p>
        <p class="small"><strong>Accès:</strong> ${access}</p>
      </article>`
    )
    .join('');
}

initBrands();
renderVehicles(vehicles);
renderEcuCatalog();

filterBrand.addEventListener('change', applyFilters);
filterModel.addEventListener('input', applyFilters);
brandSelect.addEventListener('change', updateModelsByBrand);

const rdvForm = document.getElementById('rdvForm');
const formMessage = document.getElementById('formMessage');
rdvForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const formData = new FormData(rdvForm);
  const nom = formData.get('nom');
  const marque = formData.get('marque');
  const modele = formData.get('modele');
  const date = formData.get('date');
  formMessage.textContent = `Merci ${nom}, votre demande pour ${marque} ${modele} le ${date} a été enregistrée. Nous revenons vers vous rapidement.`;
  rdvForm.reset();
  modelSelect.innerHTML = '<option value="">Sélectionner la marque d\'abord</option>';
});
