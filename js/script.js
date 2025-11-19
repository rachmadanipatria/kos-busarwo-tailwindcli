const menuList = document.querySelectorAll('.menuList li');

function activeLink() {
  menuList.forEach((item) => item.classList.remove('active'));
  this.classList.add('active');
}
menuList.forEach((item) => item.addEventListener('click', activeLink));

const hamburger = document.querySelector('#hamburger');
const sidebar = document.querySelector('aside');
const mainContent = document.querySelector('main');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('hamburger-active');
  sidebar.classList.toggle('active');
  mainContent.classList.toggle('active');
});

// content pages

const menuLinks = document.querySelectorAll('#sidebar-menu a[data-target]');
const contentSection = document.querySelectorAll('.content-section');

menuLinks.forEach((link) => {
  link.addEventListener('click', function (e) {
    const targetId = this.getAttribute('data-target');

    contentSection.forEach((section) => {
      section.classList.add('hidden');
    });

    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      targetSection.classList.remove('hidden');
    }
  });
});

const ctx = document.getElementById('donutChart');

new Chart(ctx, {
  type: 'doughnut',
  data: {
    labels: ['Occupied', 'Available', 'Maintenance'],
    datasets: [
      {
        data: [10, 4, 1],
        backgroundColor: ['#2FA201', '#C12323', '#F9DC50'],
        borderWidth: 0,
      },
    ],
  },
  options: {
    cutout: '70%',
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) => `${ctx.label}: ${ctx.parsed}`,
        },
      },
    },
  },
});

const ctz = document.getElementById('lineChart').getContext('2d');

new Chart(ctz, {
  type: 'line',
  data: {
    labels: [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ],
    datasets: [
      {
        label: 'Total Payments (Rp)',
        data: [
          2000000, 3000000, 2800000, 4000000, 4500000, 4200000, 5000000,
          4800000, 5300000, 5500000, 6000000, 6200000,
        ],
        borderColor: '#fa7055',
        backgroundColor: 'rgba(250, 112, 85, 0.1)',
        fill: true,
        tension: 0.3,
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function (value) {
            return 'Rp ' + value.toLocaleString();
          },
        },
      },
    },
    plugins: {
      legend: {
        display: true,
        labels: {
          color: '#374151',
        },
      },
    },
  },
});

// ==== Dummy Data ====
const data = [
  { no: 1, nama: 'Rea', periode: 'Agustus', tanggal: '15-08-2025' },
  { no: 2, nama: 'Mika', periode: 'Agustus', tanggal: '16-08-2025' },
  { no: 3, nama: 'Tama', periode: 'September', tanggal: '02-09-2025' },
  { no: 4, nama: 'Rafi', periode: 'September', tanggal: '05-09-2025' },
  { no: 5, nama: 'Dini', periode: 'Agustus', tanggal: '09-08-2025' },
  { no: 6, nama: 'Lina', periode: 'September', tanggal: '10-09-2025' },
  { no: 7, nama: 'Budi', periode: 'Agustus', tanggal: '12-08-2025' },
];

const rowsPerPage = 4;
let currentPage = 1;

const tableBody = document.getElementById('tableBody');
const pageInfo = document.getElementById('pageInfo');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const searchInput = document.getElementById('searchInput');
const filterPeriode = document.getElementById('filterPeriode');

function renderTable() {
  const search = searchInput.value.toLowerCase();
  const periode = filterPeriode.value;

  const filtered = data.filter(
    (item) =>
      item.nama.toLowerCase().includes(search) &&
      (periode === '' || item.periode === periode)
  );

  const start = (currentPage - 1) * rowsPerPage;
  const paginated = filtered.slice(start, start + rowsPerPage);

  tableBody.innerHTML = paginated
    .map(
      (item) => `
        <tr class="hover:bg-gray-50 transition">
          <td class="py-2 px-2">${item.no}</td>
          <td class="py-2 px-2 font-medium text-gray-700">${item.nama}</td>
          <td class="py-2 px-2 text-gray-600">${item.periode}</td>
          <td class="hidden md:table-cell py-2 px-2 text-gray-500">${item.tanggal}</td>
          <td class="py-2 px-2">
            <a href="#" class="bg-[#fa7055]/10 text-[#fa7055] hover:bg-[#fa7055]/20 font-semibold text-xs px-3 py-1 rounded-lg transition">Detail</a>
          </td>
        </tr>`
    )
    .join('');

  const totalPages = Math.ceil(filtered.length / rowsPerPage);
  pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;

  prevBtn.disabled = currentPage === 1;
  nextBtn.disabled = currentPage === totalPages;
}

prevBtn.addEventListener('click', () => {
  if (currentPage > 1) {
    currentPage--;
    renderTable();
  }
});

nextBtn.addEventListener('click', () => {
  const search = searchInput.value.toLowerCase();
  const periode = filterPeriode.value;
  const filtered = data.filter(
    (item) =>
      item.nama.toLowerCase().includes(search) &&
      (periode === '' || item.periode === periode)
  );
  const totalPages = Math.ceil(filtered.length / rowsPerPage);
  if (currentPage < totalPages) {
    currentPage++;
    renderTable();
  }
});

searchInput.addEventListener('input', () => {
  currentPage = 1;
  renderTable();
});

filterPeriode.addEventListener('change', () => {
  currentPage = 1;
  renderTable();
});

renderTable();

document.addEventListener('DOMContentLoaded', () => {
  const options = { valueNames: ['name', 'periode'] };
  const paymentTable = new List('paymentTable', options);
});
