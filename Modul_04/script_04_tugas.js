const dataAlumni = [
  { nama: "Tito Sugiharto, M.Eng.", jurusan: "Teknik Informatika", angkatan: 2020, bidang: "Computer Engineering" },
  { nama: "Erik Kurniadi, M.Kom.", jurusan: "Sistem Informasi", angkatan: 2020, bidang: "Information System" },
  { nama: "Jerry D. Rahajaan, M.Sn.", jurusan: "Desain Komunikasi Visual", angkatan: 2021, bidang: "Seni, Desain, & Media" },
  { nama: "Panji Novantara, M.T.", jurusan: "Teknik Informatika", angkatan: 2021, bidang: "Computer Science" }
];

const alumniGrid = document.getElementById("alumniGrid");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");

function renderAlumni(list) {
  alumniGrid.innerHTML = "";

  if (list.length === 0) {
    emptyState.style.display = "block";
    return;
  }

  emptyState.style.display = "none";

  list.forEach((alumni) => {
    const card = document.createElement("div");
    card.className = "alumni-card";
    card.innerHTML = `
      <h3>${alumni.nama}</h3>
      <span class="jurusan">${alumni.jurusan}</span>
      <p class="detail"><strong>Angkatan:</strong> ${alumni.angkatan}</p>
      <p class="detail"><strong>Rumpun Keilmuan:</strong> ${alumni.bidang}</p>
    `;
    alumniGrid.appendChild(card);
  });
}

searchInput.addEventListener("input", function (event) {
  const keyword = event.target.value.toLowerCase().trim();

  const hasilFilter = dataAlumni.filter((alumni) => {
    const cocokNama = alumni.nama.toLowerCase().includes(keyword);
    const cocokJurusan = alumni.jurusan.toLowerCase().includes(keyword);
    return cocokNama || cocokJurusan;
  });

  renderAlumni(hasilFilter);
});

renderAlumni(dataAlumni);