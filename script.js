
// ==========================================
// 1. MENGAMBIL ELEMEN HTML
// ==========================================

const formTiket = document.getElementById("formTiket");
const pesanNotifikasi = document.getElementById("pesanNotifikasi");
const daftarTiket = document.getElementById("daftarTiket");


// ==========================================
// 2. MENGAMBIL DATA DARI LOCAL STORAGE
// ==========================================

let dataPemesanan = JSON.parse(
    localStorage.getItem("dataPemesanan")
) || [];


// ==========================================
// 3. MENYIMPAN DATA KE LOCAL STORAGE
// ==========================================

function simpanData() {
    localStorage.setItem(
        "dataPemesanan",
        JSON.stringify(dataPemesanan)
    );
}


// ==========================================
// 4. MENAMPILKAN DAFTAR PEMESANAN
// ==========================================

function tampilkanPesanan() {

    daftarTiket.innerHTML = "";

    if (dataPemesanan.length === 0) {
        daftarTiket.innerHTML =
            "<p>Belum ada pemesanan tiket.</p>";
        return;
    }

    dataPemesanan.forEach(function(data) {

        const kartu = document.createElement("div");
        kartu.classList.add("kartu-pesanan");

        kartu.innerHTML = `
            <p><strong>Nama:</strong> ${data.nama}</p>
            <p><strong>Email:</strong> ${data.email}</p>
            <p><strong>Nomor HP:</strong> ${data.telepon}</p>
            <p><strong>Tanggal Kunjungan:</strong> ${data.tanggal}</p>
            <p><strong>Jumlah Tiket:</strong> ${data.jumlah}</p>

            <button type="button" class="btn-hapus">
                Hapus Pesanan
            </button>

            <hr>
        `;

        const tombolHapus = kartu.querySelector(".btn-hapus");

        tombolHapus.addEventListener("click", function() {

            dataPemesanan = dataPemesanan.filter(function(item) {
                return item.id !== data.id;
            });

            simpanData();
            tampilkanPesanan();

            pesanNotifikasi.textContent = "";
            pesanNotifikasi.style.display = "none";
        });

        daftarTiket.appendChild(kartu);
    });
}


// ==========================================
// 5. PROSES FORM PEMESANAN TIKET
// ==========================================

formTiket.addEventListener("submit", function(event) {

    event.preventDefault();

    // Validasi formulir
    if (!formTiket.checkValidity()) {
        formTiket.reportValidity();
        return;
    }

    // Mengambil nilai dari input
    const pesananBaru = {

        id: Date.now() + Math.random(),

        nama: document.getElementById("nama").value,

        email: document.getElementById("email").value,

        telepon: document.getElementById("telepon").value,

        tanggal: document.getElementById("tanggal").value,

        jumlah: document.getElementById("jumlah").value
    };

    // Menambahkan data baru
    dataPemesanan.push(pesananBaru);

    // Menyimpan dan menampilkan data
    simpanData();
    tampilkanPesanan();

    // Notifikasi berhasil
    pesanNotifikasi.textContent =
        "Pemesanan tiket berhasil! Terima kasih telah memesan di Dufan Explorer.";

    pesanNotifikasi.style.display = "block";

    // Mengosongkan formulir
    formTiket.reset();
});


// ==========================================
// 6. MENAMPILKAN DATA SAAT HALAMAN DIBUKA
// ==========================================

tampilkanPesanan();


// ==========================================
// 7. FITUR JQUERY DAN AJAX
// ==========================================

$(document).ready(function() {

    // --------------------------------------
    // A. MENYEMBUNYIKAN DAFTAR PEMESANAN
    // --------------------------------------

    $("#toggleTiket").click(function() {

        $("#daftarTiket").slideToggle(500);

        if ($(this).text() === "Sembunyikan Daftar") {

            $(this).text("Tampilkan Daftar");

        } else {

            $(this).text("Sembunyikan Daftar");
        }
    });


    // --------------------------------------
    // B. MEMUAT DATA WAHANA MENGGUNAKAN AJAX
    // --------------------------------------

    // AJAX: MEMUAT DATA WAHANA SECARA OTOMATIS

$.ajax({

    url: "wisata.json",

    method: "GET",

    dataType: "json",

    success: function(data) {

        let isiWahana = "";

        data.forEach(function(wahana) {

            isiWahana += `
                <article class="wahana-card">

                    <img src="${wahana.gambar}" alt="${wahana.nama}">

                    <div class="wahana-info">
                        <h3>${wahana.nama}</h3>

                        <p>${wahana.deskripsi}</p>

                        <p>
                            <strong>Harga:</strong>
                            Rp ${Number(wahana.harga).toLocaleString("id-ID")}
                        </p>
                    </div>

                </article>
            `;
        });

        $("#hasilWahana").html(isiWahana);
    },

    error: function() {

        $("#hasilWahana").html(
            "<p>Data wahana gagal dimuat.</p>"
        );

    }

});
});
