// Konfigurasi Input Schema untuk masing-masing Fitur
const schemaTools = {
    naruto: {
        title: "Teks Naruto",
        inputs: [{ id: "text", label: "Masukkan Teks", type: "text", placeholder: "Contoh: Uzumaki" }],
        buildUrl: (vals) => `https://api.cmnty.biz.id/maker/naruto?text=${encodeURIComponent(vals.text)}`
    },
    brat: {
        title: "Teks Brat",
        inputs: [{ id: "text", label: "Masukkan Teks", type: "text", placeholder: "Contoh: Simpel" }],
        buildUrl: (vals) => `https://api.cmnty.biz.id/maker/brat?text=${encodeURIComponent(vals.text)}`
    },
    bratvid: {
        title: "Teks Bratvid",
        inputs: [{ id: "text", label: "Masukkan Teks", type: "text", placeholder: "Contoh: Bergerak" }],
        buildUrl: (vals) => `https://api.cmnty.biz.id/maker/bratvid?text=${encodeURIComponent(vals.text)}`
    },
    removebg: {
        title: "Hapus Background",
        inputs: [{ id: "url", label: "Upload URL Gambar", type: "url", placeholder: "https://example.com/gambar.jpg" }],
        buildUrl: (vals) => `https://api.cmnty.biz.id/tools/removebg?url=${encodeURIComponent(vals.url)}`
    },
    ml: {
        title: "Lobi Mobile Legends",
        inputs: [
            { id: "usr", label: "Nama Player", type: "text", placeholder: "Contoh: Limitless" },
            { id: "rank", label: "Rank", type: "text", placeholder: "Contoh: imo" },
            { id: "avatar", label: "URL Avatar/Foto", type: "url", placeholder: "https://example.com/avatar.jpg" }
        ],
        buildUrl: (vals) => `https://api.cmnty.biz.id/maker/fake-ml?usr=${encodeURIComponent(vals.usr)}&rank=${encodeURIComponent(vals.rank)}&border=random&lobby_type=indo&avatar=${encodeURIComponent(vals.avatar)}`
    },
    ff: {
        title: "Lobi Free Fire",
        inputs: [{ id: "usr", label: "Nama Player", type: "text", placeholder: "Contoh: BooyahKing" }],
        buildUrl: (vals) => `https://api.cmnty.biz.id/maker/fake-ff?usr=${encodeURIComponent(vals.usr)}`
    },
    ktp: {
        title: "Buat E-KTP",
        inputs: [
            { id: "provinsi", label: "Provinsi", type: "text", placeholder: "DKI JAKARTA" },
            { id: "kota", label: "Kota/Kabupaten", type: "text", placeholder: "JAKARTA SELATAN" },
            { id: "nik", label: "NIK", type: "text", placeholder: "317XXXXXXXXXXXXX" },
            { id: "nama", label: "Nama Lengkap", type: "text", placeholder: "Rizki Perkasa" },
            { id: "ttl", label: "Tempat, Tanggal Lahir", type: "text", placeholder: "Jakarta, 12-12-1998" },
            { id: "jenis_kelamin", label: "Jenis Kelamin", type: "text", placeholder: "LAKI-LAKI / PEREMPUAN" },
            { id: "golongan_darah", label: "Golongan Darah", type: "text", placeholder: "O / A / B / AB" },
            { id: "alamat", label: "Alamat", type: "text", placeholder: "Jl. Sudirman No. 1" },
            { id: "rt_rw", label: "RT/RW", type: "text", placeholder: "001/002" },
            { id: "kel_desa", label: "Kelurahan/Desa", type: "text", placeholder: "Karet" },
            { id: "kecamatan", label: "Kecamatan", type: "text", placeholder: "Setiabudi" },
            { id: "agama", label: "Agama", type: "text", placeholder: "ISLAM" },
            { id: "status", label: "Status Perkawinan", type: "text", placeholder: "BELUM KAWIN" },
            { id: "pekerjaan", label: "Pekerjaan", type: "text", placeholder: "KARYAWAN" },
            { id: "terbuat", label: "Tanggal Pembuatan", type: "text", placeholder: "09-07-2026" },
            { id: "pas_photo", label: "URL Pas Foto", type: "url", placeholder: "https://example.com/foto.jpg" }
        ],
        buildUrl: (vals) => {
            return `https://api.cmnty.biz.id/canvas/ektp?provinsi=${encodeURIComponent(vals.provinsi)}&kota=${encodeURIComponent(vals.kota)}&nik=${encodeURIComponent(vals.nik)}&nama=${encodeURIComponent(vals.nama)}&ttl=${encodeURIComponent(vals.ttl)}&jenis_kelamin=${encodeURIComponent(vals.jenis_kelamin)}&golongan_darah=${encodeURIComponent(vals.golongan_darah)}&alamat=${encodeURIComponent(vals.alamat)}&rt%2Frw=${encodeURIComponent(vals.rt_rw)}&kel%2Fdesa=${encodeURIComponent(vals.kel_desa)}&kecamatan=${encodeURIComponent(vals.kecamatan)}&agama=${encodeURIComponent(vals.agama)}&status=${encodeURIComponent(vals.status)}&pekerjaan=${encodeURIComponent(vals.pekerjaan)}&kewarganegaraan=WNI&masa_berlaku=Seumur+Hidup&terbuat=${encodeURIComponent(vals.terbuat)}&pas_photo=${encodeURIComponent(vals.pas_photo)}`;
        }
    }
};

let currentTool = "naruto";
let latestGeneratedUrl = "";

// DOM Elements
const navButtons = document.querySelectorAll('.nav-btn');
const toolTitle = document.getElementById('tool-title');
const dynamicInputs = document.getElementById('dynamic-inputs');
const generatorForm = document.getElementById('generator-form');
const resultImage = document.getElementById('result-image');
const placeholderText = document.getElementById('placeholder-text');
const loadingSpinner = document.getElementById('loading');
const btnDownload = document.getElementById('btn-download');

// Function: Render Form input secara Dinamis
function renderForm(toolKey) {
    currentTool = toolKey;
    const data = schemaTools[toolKey];
    toolTitle.textContent = data.title;
    dynamicInputs.innerHTML = "";

    data.inputs.forEach(input => {
        const div = document.createElement('div');
        div.className = 'form-group';
        div.innerHTML = `
            <label for="${input.id}">${input.label}</label>
            <input type="${input.type}" id="${input.id}" name="${input.id}" placeholder="${input.placeholder}" required autocomplete="off">
        `;
        dynamicInputs.appendChild(div);
    });
}

// Event: Switch Tab Menu
navButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        navButtons.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        renderForm(e.target.getAttribute('data-target'));
    });
});

// Event: Submit Form / Generate Image
generatorForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Ambil semua data input form
    const formData = new FormData(generatorForm);
    const values = {};
    for (let [key, value] of formData.entries()) {
        values[key] = value;
    }

    // Bangun URL API berdasarkan skema tools terpilih
    const targetUrl = schemaTools[currentTool].buildUrl(values);
    latestGeneratedUrl = targetUrl;

    // Tampilkan Loading State
    placeholderText.classList.add('hidden');
    resultImage.classList.add('hidden');
    btnDownload.classList.add('hidden');
    loadingSpinner.classList.remove('hidden');

    // Load gambar ke element image src
    resultImage.src = targetUrl;
});

// Event: Image Load Success Handler
resultImage.addEventListener('load', () => {
    loadingSpinner.classList.add('hidden');
    resultImage.classList.remove('hidden');
    btnDownload.classList.remove('hidden');
});

// Event: Image Load Error Handler
resultImage.addEventListener('error', () => {
    loadingSpinner.classList.add('hidden');
    placeholderText.classList.remove('hidden');
    placeholderText.textContent = "Gagal memuat.";
    btnDownload.classList.add('hidden');
});

// Event: Download handler menggunakan Fetch Blob (Menghindari buka tab baru)
btnDownload.addEventListener('click', async () => {
    if (!latestGeneratedUrl) return;
    
    const initialText = btnDownload.textContent;
    try {
        btnDownload.textContent = "Downloading...";
        btnDownload.disabled = true;

        const response = await fetch(latestGeneratedUrl);
        const blob = await response.blob();
        const blobUrl = window.URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = blobUrl;
        a.download = `${currentTool}_${Date.now()}.png`;
        document.body.appendChild(a);
        a.click();
        
        // Pembersihan
        document.body.removeChild(a);
        window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
        // Fallback jika terjadi limitasi CORS pada API stream langsung
        window.open(latestGeneratedUrl, '_blank');
    } finally {
        btnDownload.textContent = initialText;
        btnDownload.disabled = false;
    }
});

// Initialize form pertama kali saat load website
renderForm("naruto");
