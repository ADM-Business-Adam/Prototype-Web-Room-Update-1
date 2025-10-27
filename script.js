// ======================
// SISTEM BOOKING RUANG
// ======================

// Ambil semua tombol booking
const bookingButtons = document.querySelectorAll(".btn-secondary");

// Fungsi utama booking
bookingButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const roomCard = button.closest(".room-card");
    const building = button.closest(".building").querySelector("h3").innerText;
    const roomName = roomCard.querySelector("h4").innerText;
    const timeSlot = roomCard
      .querySelector("p:nth-of-type(2)")
      .innerText.replace("Jam Kosong: ", "");

    // Pesan konfirmasi (lebih ringkas di layar kecil)
    const message = `Booking ruang ${roomName} di ${building}\nJam: ${timeSlot}\n\nLanjutkan pemesanan?`;

    // Konfirmasi
    const confirmBooking = window.confirm(message);

    if (confirmBooking) {
      // Ubah status ruang
      const statusSpan = roomCard.querySelector(".status");
      statusSpan.textContent = "Terpakai";
      statusSpan.classList.remove("available");
      statusSpan.classList.add("booked");

      // Ubah tombol
      button.textContent = "Sudah Dipesan";
      button.classList.remove("btn-secondary");
      button.classList.add("btn-disabled");
      button.disabled = true;

      // Ubah info jam
      const timeInfo = roomCard.querySelector("p:nth-of-type(2)");
      timeInfo.textContent = "Sedang Dipakai";

      // Simpan ke localStorage
      saveRoomStatus(building, roomName, "booked");

      // Tampilkan notifikasi kecil (lebih cocok untuk HP)
      showToast(`✅ Ruang ${roomName} berhasil dipesan!`);
    }
  });
});

// ======================
// SIMPAN STATUS BOOKING
// ======================
function saveRoomStatus(building, room, status) {
  const roomData = JSON.parse(localStorage.getItem("bookedRooms")) || [];
  const updated = roomData.filter(r => !(r.building === building && r.room === room));
  updated.push({ building, room, status });
  localStorage.setItem("bookedRooms", JSON.stringify(updated));
}

// ======================
// PULIHKAN STATUS SAAT REFRESH
// ======================
function restoreRoomStatus() {
  const roomData = JSON.parse(localStorage.getItem("bookedRooms")) || [];
  roomData.forEach(({ building, room }) => {
    const buildingSection = Array.from(document.querySelectorAll(".building"))
      .find(b => b.querySelector("h3").innerText === building);
    if (!buildingSection) return;

    const roomCard = Array.from(buildingSection.querySelectorAll(".room-card"))
      .find(r => r.querySelector("h4").innerText === room);
    if (!roomCard) return;

    const statusSpan = roomCard.querySelector(".status");
    const button = roomCard.querySelector("button");
    const timeInfo = roomCard.querySelector("p:nth-of-type(2)");

    statusSpan.textContent = "Terpakai";
    statusSpan.classList.remove("available");
    statusSpan.classList.add("booked");

    button.textContent = "Sudah Dipesan";
    button.classList.remove("btn-secondary");
    button.classList.add("btn-disabled");
    button.disabled = true;

    timeInfo.textContent = "Sedang Dipakai";
  });
}

// Jalankan saat halaman dimuat
document.addEventListener("DOMContentLoaded", restoreRoomStatus);

// ======================
// TOAST / NOTIFIKASI MINI
// ======================
function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;

  Object.assign(toast.style, {
    position: "fixed",
    bottom: "20px",
    left: "50%",
    transform: "translateX(-50%)",
    background: "#1e2a5e",
    color: "#fff",
    padding: "10px 20px",
    borderRadius: "8px",
    fontSize: "0.9rem",
    boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
    zIndex: 9999,
    opacity: "0",
    transition: "opacity 0.3s ease",
  });

  document.body.appendChild(toast);
  setTimeout(() => (toast.style.opacity = "1"), 50);

  setTimeout(() => {
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

// ======================
// TOMBOL RESET (OPSIONAL)
// ======================
// Tambahkan tombol di footer jika mau reset semua booking
const footer = document.querySelector("footer");
const resetBtn = document.createElement("button");
resetBtn.textContent = "🔄 Reset Semua Booking";
resetBtn.style = `
  margin-top: 10px;
  background: #ff5252;
  color: #fff;
  border: none;
  padding: 8px 15px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.9rem;
`;
resetBtn.addEventListener("click", () => {
  if (confirm("Yakin ingin menghapus semua data booking?")) {
    localStorage.removeItem("bookedRooms");
    showToast("✅ Semua data booking telah dihapus!");
    setTimeout(() => window.location.reload(), 800);
  }
});
footer.appendChild(resetBtn);
