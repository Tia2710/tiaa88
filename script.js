// Fungsi otomatis saat menu diklik: mengisi form pesanan secara instan
function pilihMenu(namaMenu, hargaMenu) {
    const kolomPesanan = document.getElementById('pesanan');
    
    // Menambahkan nama menu ke dalam kotak form pemesanan
    if (kolomPesanan.value === "") {
        kolomPesanan.value = namaMenu + " (1x)";
    } else {
        kolomPesanan.value += ", " + namaMenu + " (1x)";
    }
    
    // Memberikan efek scroll otomatis langsung mengarah ke formulir di bawah agar pembeli sadar barang sudah masuk keranjang
    document.getElementById('formPemesanan').scrollIntoView({ behavior: 'smooth' });
}

// Fungsi pengiriman form data pesanan
function kirimPesanan(event) {
    event.preventDefault(); // Mencegah halaman reload otomatis
    
    const nama = document.getElementById('nama').value;
    const nohp = document.getElementById('nohp').value;
    const detailPesanan = document.getElementById('pesanan').value;
    
    // Menampilkan rangkuman struk pembelian sederhana di browser
    alert("Terima kasih " + nama + "!\nPesanan Anda:\n" + detailPesanan + "\nTelah kami catat. Kami akan segera menghubungi nomor " + nohp + ".");
    
    // Reset form setelah selesai memesan
    document.getElementById('formPemesanan').reset();
}
