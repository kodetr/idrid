<?php
require_once 'config.php';
?>
<!DOCTYPE html>
<html lang="id">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <base href="<?php echo BASE_URL; ?>">
    <title>IDRiD</title>
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
        rel="stylesheet">
    <link rel="icon" type="image/x-icon" href="assets/images/logo.png">

    <style>
        .upload-area {
            position: relative;
            min-height: 300px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            cursor: pointer !important;
        }

        .upload-area input[type="file"] {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            opacity: 0;
            cursor: pointer;
            z-index: 2;
        }

        .upload-area label.btn-secondary {
            position: relative;
            z-index: 3;
            cursor: pointer;
        }

        .upload-area *:not(input):not(label) {
            pointer-events: none;
        }

        .upload-area label.btn-secondary {
            pointer-events: auto;
        }

        /* Image preview */
        #imagePreview {
            min-height: 200px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #f8fafc;
            border-radius: 12px;
            overflow: hidden;
        }

        #imagePreview img {
            max-width: 100%;
            max-height: 400px;
            object-fit: contain;
        }

        /* Button states */
        #analyzeBtn:disabled {
            opacity: 0.5;
            cursor: not-allowed;
        }

        /* Loading overlay */
        #loadingOverlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: none;
            justify-content: center;
            align-items: center;
            z-index: 9999;
            flex-direction: column;
        }

        .loading-spinner {
            width: 60px;
            height: 60px;
            border: 5px solid rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            border-top-color: #4f46e5;
            animation: spin 1s linear infinite;
            margin-bottom: 20px;
        }

        @keyframes spin {
            to {
                transform: rotate(360deg);
            }
        }

        /* Error message */
        .error-message {
            background: #fee;
            color: #c00;
            padding: 15px;
            border-radius: 8px;
            margin: 15px 0;
            border-left: 4px solid #c00;
            display: none;
        }

        .error-message.show {
            display: block;
        }

        /* Success message */
        .success-message {
            background: #efe;
            color: #090;
            padding: 15px;
            border-radius: 8px;
            margin: 15px 0;
            border-left: 4px solid #090;
            display: none;
        }

        .success-message.show {
            display: block;
        }

        /* Responsive adjustments */
        @media (max-width: 768px) {
            .upload-area {
                min-height: 250px;
                padding: 20px !important;
            }

            .upload-area h3 {
                font-size: 1.2rem;
            }
        }

        .logo-row {
            display: flex;
            justify-content: flex-start; 
            align-items: center;
            gap: 30px;
            margin-bottom: 20px; 
            flex-wrap: wrap; 
        }
        
        .logo-item {
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .logo-item img {
            height: 50px;
            width: auto; 
            object-fit: contain;
            /*filter: brightness(0) invert(0); */
        }
    </style>
</head>

<body>
    <!-- Loading Overlay -->
    <div id="loadingOverlay">
        <div class="loading-spinner"></div>
        <div style="color: white; font-size: 1.2rem; text-align: center;">
            <p>Memproses gambar...</p>
            <p style="font-size: 0.9rem; opacity: 0.8;">Harap tunggu beberapa saat</p>
        </div>
    </div>

    <!-- Header -->
    <header class="header">
        <div class="container">
            <div class="logo">
                <i class="fas fa-eye-medical"></i>
                <div>
                    <h1>Retinopathy</h1>
                    <p style="color:#000">Sistem Deteksi Retinopathy</p>
                </div>
            </div>
            <nav>
                <ul>
                    <li><a href="#" class="active"><i class="fas fa-home"></i> Home</a></li>
                    <li><a href="#teams"><i class="fas fa-users"></i> Teams</a></li>
                    <li><a href="#about"><i class="fas fa-info-circle"></i> About</a></li>
                    <li><a href="#testing"><i class="fas fa-vial"></i> Testing</a></li>
                    <li><a href="#download"><i class="fas fa-mobile-alt"></i> Mobile</a></li>
                    <li><a href="#api"><i class="fas fa-code"></i> API</a></li>
                    </li>
                </ul>
            </nav>
        </div>
    </header>

    <!-- Hero Section -->
    <section class="hero">
        <div class="container">
            <div class="hero-content">
                <div class="logo-row">
                    <div class="logo-item">
                        <img src="assets/images/ubg.png"/>
                    </div>
                    <div class="logo-item">
                        <img src="assets/images/brin.png"/>
                    </div>
                    <div class="logo-item">
                        <img src="assets/images/kem_rise.png"/>
                    </div>
                    <div class="logo-item">
                        <img src="assets/images/lpdp.png"/>
                    </div>
                </div>
                <div class="hero-image"></div>
                
                <h2>Retinopathy</h2>
                <p>Sistem Deteksi Retinopathy dan DME menggunakan algoritma DenseNet-121.</p>
                <div class="hero-buttons">
                    <a href="#upload" class="btn-secondary">
                        <i class="fas fa-upload"></i> Mulai Analisis
                    </a>
                </div>
                <div class="hero-stats">
                    <div class="stat-item">
                        <i class="fas fa-bolt"></i>
                        <div>
                            <h3 style="color:#000">Real-time</h3>
                            <p style="color:#000">Analisis Instan</p>
                        </div>
                    </div>
                    <div class="stat-item">
                        <i class="fas fa-shield-alt"></i>
                        <div>
                            <h3 style="color:#000">Aman</h3>
                            <p style="color:#000">Data Terproteksi</p>
                        </div>
                    </div>
                    <div class="stat-item">
                        <i class="fas fa-chart-line"></i>
                        <div>
                            <h3 style="color:#000">Akurat</h3>
                            <p style="color:#000">AI Terlatih</p>
                        </div>
                    </div>
                </div>
            </div>
            <div class="hero-image">
                <img src="assets/images/retina_mata.png" alt="Diagram Retina">
                <div class="image-badge">
                    <i class="fas fa-robot"></i>
                    <span>Retina IDRiD</span>
                </div>
            </div>
        </div>
    </section>

    <!-- Testing Data Section -->
    <section id="testing" class="testing-section">
        <div class="container">
            <div class="testing-header">
                <h2>
                    <i class="fas fa-vial"></i> Data Testing
                </h2>
                <p>Uji sistem dengan data retina dari berbagai kondisi DR & DME</p>
            </div>

            <!-- Horizontal List Container -->
            <div class="testing-container">
                <div class="testing-horizontal-list" id="testingList">
                    <!-- Test case items will be loaded here by JavaScript -->
                </div>

                <!-- Navigation Controls -->
                <div class="testing-controls">
                    <button class="nav-btn" id="prevBtn" title="Previous">
                        <i class="fas fa-chevron-left"></i>
                    </button>

                    <div class="dots-indicator" id="dotsContainer">
                        <!-- Dots will be generated by JavaScript -->
                    </div>

                    <button class="nav-btn" id="nextBtn" title="Next">
                        <i class="fas fa-chevron-right"></i>
                    </button>
                </div>
            </div>
        </div>
    </section>

    <!-- Upload Section -->
    <section id="upload" class="upload-section">
        <div class="container">
            <div class="section-header">
                <h2 class="section-title">
                    <i class="fas fa-cloud-upload-alt"></i> Upload Retina
                </h2>
                <p class="section-subtitle">Upload gambar fundus retina untuk dianalisis oleh sistem AI kami</p>
            </div>

            <!-- Error/Success Messages -->
            <div id="errorMessage" class="error-message"></div>
            <div id="successMessage" class="success-message"></div>

            <div class="upload-container">
                <!-- Upload Area -->
                <div class="upload-area" id="uploadArea">
                    <input type="file" id="imageInput" accept="image/jpeg,image/png,image/jpg">

                    <i class="fas fa-cloud-upload-alt upload-icon"></i>
                    <h3>Klik atau Seret & Lepas Gambar</h3>
                    <p>Format yang didukung: JPG, PNG</p>

                    <label for="imageInput" class="btn-secondary upload-btn">
                        <i class="fas fa-folder-open"></i> Pilih File dari Komputer
                    </label>

                    <p class="upload-hint">Ukuran maksimal: 5MB</p>
                </div>

                <!-- Image Preview -->
                <div class="image-preview" id="imagePreview">
                    <div class="preview-placeholder">
                        <i class="fas fa-image"></i>
                        <p>Preview gambar akan muncul di sini</p>
                    </div>
                </div>

                <!-- Upload Actions -->
                <div class="upload-actions">
                    <button id="analyzeBtn" class="btn-primary" disabled>
                        <i class="fas fa-search"></i> ANALYZE AI
                    </button>
                    <button id="resetBtn" class="btn-secondary">
                        <i class="fas fa-redo"></i> RESET
                    </button>
                </div>
            </div>

            <!-- Upload Guide -->
            <div class="guide-box">
                <h3><i class="fas fa-lightbulb"></i> Panduan Upload Gambar Retina</h3>
                <div class="guide-list">
                    <div class="guide-item">
                        <div class="guide-icon">
                            <i class="fas fa-check-circle"></i>
                        </div>
                        <div class="guide-content">
                            <h4>Gambar Jelas</h4>
                            <p>Pastikan gambar fokus pada area retina dan tidak blur</p>
                        </div>
                    </div>
                    <div class="guide-item">
                        <div class="guide-icon">
                            <i class="fas fa-check-circle"></i>
                        </div>
                        <div class="guide-content">
                            <h4>Pencahayaan Baik</h4>
                            <p>Gunakan pencahayaan yang cukup dan merata</p>
                        </div>
                    </div>
                    <div class="guide-item">
                        <div class="guide-icon">
                            <i class="fas fa-check-circle"></i>
                        </div>
                        <div class="guide-content">
                            <h4>Kontras Optimal</h4>
                            <p>Pastikan kontras gambar baik untuk analisis akurat</p>
                        </div>
                    </div>
                    <div class="guide-item">
                        <div class="guide-icon">
                            <i class="fas fa-check-circle"></i>
                        </div>
                        <div class="guide-content">
                            <h4>Format Tepat</h4>
                            <p>Gunakan format JPG atau PNG dengan ukuran maksimal 5MB</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Results Section (Initially Hidden) -->
    <section id="results" class="results-section" style="display: none;">
        <div class="container">

            <div class="results-container">
                <div class="results-placeholder">
                    <div class="placeholder-content">
                        <i class="fas fa-microscope"></i>
                        <h3>Analisis Sedang Berjalan</h3>
                        <p>Sistem AI sedang menganalisis gambar retina Anda...</p>
                        <div class="loading-dots">
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Teams Section -->
    <section id="teams" class="teams-section">
        <div class="teams-container">
            <div class="teams-header">
                <h2>
                    <i class="fas fa-users"></i> Tim Kami
                </h2>
                <p>Kenali tim di balik pengembangan sistem deteksi DR & DME</p>
            </div>

            <!-- Department Tabs -->
            <div class="department-tabs" id="teamTabs">
                <button class="tab-btn active" data-department="all">
                    <i class="fas fa-globe"></i> Semua Tim
                </button>
                <button class="tab-btn" data-department="ai">
                    <i class="fas fa-brain"></i> AI Research
                </button>
                <button class="tab-btn" data-department="medical">
                    <i class="fas fa-stethoscope"></i> Medical Team
                </button>
                <button class="tab-btn" data-department="development">
                    <i class="fas fa-code"></i> Development
                </button>
                <button class="tab-btn" data-department="research">
                    <i class="fas fa-flask"></i> Research
                </button>
            </div>

            <!-- Teams Grid -->
            <div class="teams-grid" id="teamsGrid">
                <!-- Team members will be loaded here by JavaScript -->
            </div>

            <!-- Team Stats -->
            <div class="team-stats">
                <div class="stat-item">
                    <div class="stat-icon">
                        <i class="fas fa-users"></i>
                    </div>
                    <div class="stat-number" id="totalMembers">3</div>
                    <div class="stat-label">Total Anggota Tim</div>
                </div>

                <div class="stat-item">
                    <div class="stat-icon">
                        <i class="fas fa-graduation-cap"></i>
                    </div>
                    <div class="stat-number" id="phdCount">2</div>
                    <div class="stat-label">Doktor & Spesialis</div>
                </div>

                <div class="stat-item">
                    <div class="stat-icon">
                        <i class="fas fa-project-diagram"></i>
                    </div>
                    <div class="stat-number" id="projectYears">0</div>
                    <div class="stat-label">Tahun Pengalaman</div>
                </div>

                <div class="stat-item">
                    <div class="stat-icon">
                        <i class="fas fa-award"></i>
                    </div>
                    <div class="stat-number" id="publicationCount">0</div>
                    <div class="stat-label">Publikasi Ilmiah</div>
                </div>
            </div>
    </section>
    
    <!-- About Section -->
    <section id="about" class="about-section">
        <div class="container">
            <div class="section-header">
                <h2 class="section-title">
                    <i class="fas fa-info-circle"></i> Tentang Aplikasi
                </h2>
                <p class="section-subtitle">Sistem Deteksi Retinopathy Diabetik (DR) dan Diabetic Macular Edema (DME) berbasis Deep Learning</p>
            </div>
    
            <div class="about-grid">
                <div class="about-card">
                    
                    <p style="text-align: justify">
                    Aplikasi Deteksi Diabetic Retinopathy ini dikembangkan sebagai bagian dari kegiatan penelitian yang bertujuan untuk mendukung deteksi dini komplikasi diabetes mellitus pada retina mata. Sistem ini memanfaatkan teknologi kecerdasan buatan (Artificial Intelligence) dan deep learning berbasis citra retina untuk membantu proses identifikasi tingkat keparahan Diabetic Retinopathy secara otomatis dan objektif.
                    </p>
                     <p style="text-align: justify">
                    Penelitian ini berfokus pada pengolahan citra fundus retina menggunakan model deep learning terlatih (pretrained models) yang telah disesuaikan (fine-tuning) agar mampu mengenali pola patologis khas Diabetic Retinopathy dengan tingkat akurasi yang tinggi.
                    </p>
                     <p style="text-align: justify">
                    Penelitian dan pengembangan aplikasi ini didanai melalui skema hibah penelitian yang diselenggarakan oleh Badan Riset dan Inovasi Nasional (BRIN) Republik Indonesia berdasarkan Surat Keputusan Nomor 105/II.7/HK/2025 tentang Penerima Program Riset dan Inovasi untuk Indonesia Maju Kompetisi Gelombang 10.
                    </p>
                     <p style="text-align: justify">
                    Kami menyampaikan apresiasi dan ucapan terima kasih yang sebesar-besarnya kepada Badan Riset dan Inovasi Nasional (BRIN) atas dukungan pendanaan, serta kepercayaan yang diberikan dalam pelaksanaan penelitian ini. Ucapan terima kasih juga kami sampaikan kepada seluruh tim peneliti, mitra akademik, serta pihak-pihak yang telah berkontribusi dalam pengembangan, pengujian, dan penyempurnaan sistem ini. Dukungan dan kolaborasi yang terjalin menjadi faktor penting dalam mewujudkan inovasi yang diharapkan dapat memberikan manfaat nyata bagi peningkatan kualitas deteksi dini Diabetic Retinopathy di Indonesia.
                    </p>
                   
                </div>
        </div>
    </section>

    <!-- API Section -->
    <section id="api" class="api-section">
        <div class="container">
            <h2 class="section-title">
                <i class="fas fa-code"></i> API Integration
            </h2>
            <p class="section-subtitle">Integrasikan sistem deteksi ke aplikasi Anda</p>

            <div class="api-container">
                <div class="api-docs">
                    <h3><i class="fas fa-book"></i> Dokumentasi API</h3>

                    <div class="api-endpoint">
                        <div class="endpoint-header">
                            <span class="method post">POST</span>
                            <code>/api/predict</code>
                        </div>
                        <p class="endpoint-description">Endpoint untuk melakukan prediksi pada gambar retina.</p>

                        <h4>Parameter Request:</h4>
                        <div class="parameter-table">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Parameter</th>
                                        <th>Tipe</th>
                                        <th>Wajib</th>
                                        <th>Deskripsi</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><code>image</code></td>
                                        <td>File</td>
                                        <td>Ya</td>
                                        <td>File gambar retina (JPG, PNG)</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <h4>Contoh Request (cURL):</h4>
                        <pre><code>curl -X POST "https://kodetr-idrid.hf.space/api/predict" \
  -F "image=@retina.jpg" \
  -H "Accept: application/json"</code></pre>

                        <h4>Contoh Response Sukses:</h4>
                        <pre><code>{
    "success": true,
    "timestamp": "2024-01-15 10:30:00",
    "dr": {
        "name": "No DR",
        "confidence": 85.5,
        "color": "#10b981",
        "recommendation": "Lanjutkan pola hidup sehat..."
    },
    "dme": {
        "name": "No DME",
        "confidence": 92.3,
        "color": "#10b981",
        "recommendation": "Belum ditemukan tanda..."
    }
}</code></pre>

                        <h4>Contoh Response Error:</h4>
                        <pre><code>{
    "success": false,
    "error": "File tidak ditemukan",
    "timestamp": "2024-01-15 10:30:00"
}</code></pre>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Download App Section -->
    <section id="download" class="download-section">
        <div class="download-container">
            <div class="download-header">
                <h2>
                    <i class="fas fa-mobile-alt"></i> Download Aplikasi Mobile
                </h2>
                <p>Analisis retina diabetes langsung dari smartphone Anda. Tersedia untuk Android & iOS.</p>
            </div>

            <div class="download-content">
                <!-- Phone Mockup -->
                <div class="phone-mockup">
                    <div class="mockup-container">
                        <div class="phone-frame">
                            <div class="phone-details">
                                <div class="phone-notch"></div>
                                <div class="phone-buttons">
                                    <div class="phone-button"></div>
                                    <div class="phone-button"></div>
                                </div>
                            </div>

                            <div class="phone-screen">
                                <div class="screen-content">
                                    <div class="app-header">
                                        <i class="fas fa-eye-medical"></i>
                                        <h3>Deteksi Retinopathy</h3>
                                        <p>Mobile App v1.0</p>
                                    </div>

                                    <div class="app-features">
                                        <div class="feature-item">
                                            <i class="fas fa-camera"></i>
                                            <span>Ambil foto retina langsung</span>
                                        </div>
                                        <div class="feature-item">
                                            <i class="fas fa-brain"></i>
                                            <span>Analisis AI real-time</span>
                                        </div>
                                        <div class="feature-item">
                                            <i class="fas fa-history"></i>
                                            <span>Riwayat analisis</span>
                                        </div>
                                        <div class="feature-item">
                                            <i class="fas fa-shield-alt"></i>
                                            <span>Data terenkripsi</span>
                                        </div>
                                    </div>

                                    <div class="app-footer">
                                        <div class="download-badge">
                                            <i class="fas fa-download"></i>
                                            <span>Download Now</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Platform Cards -->
                <div class="platform-cards">
                    <!-- Android Card -->
                    <div class="platform-card" id="androidCard">
                        <div class="platform-header">
                            <div class="platform-icon android">
                                <i class="fab fa-android"></i>
                            </div>
                            <div class="platform-title">
                                <h3>Android App</h3>
                                <p>Versi 1.0.0 • 15MB</p>
                            </div>
                        </div>

                        <div class="platform-features">
                            <div class="platform-feature">
                                <i class="fas fa-check"></i>
                                <span>Kompatibel Android 8.0+</span>
                            </div>
                            <div class="platform-feature">
                                <i class="fas fa-check"></i>
                                <span>Optimized untuk kamera smartphone</span>
                            </div>
                            <div class="platform-feature">
                                <i class="fas fa-check"></i>
                                <span>Privasi data terjamin</span>
                            </div>
                        </div>

                        <div class="platform-actions">
                            <!-- <a href="https://play.google.com/store/apps/details?id=com.drdme.detection" target="_blank"
                                class="download-btn primary">
                                <i class="fab fa-google-play"></i>
                                Google Play
                            </a> -->
                            <a href="assets/downloads/idrid.apk" class="download-btn secondary">
                                <i class="fas fa-download"></i>
                                Download APK
                            </a>
                        </div>
                    </div>

                    <!-- iOS Card -->
                    <div class="platform-card" id="iosCard">
                        <div class="platform-header">
                            <div class="platform-icon ios">
                                <i class="fab fa-apple"></i>
                            </div>
                            <div class="platform-title">
                                <h3>iOS App</h3>
                                <p>Versi 1.0.0 • 25MB</p>
                            </div>
                        </div>

                        <div class="platform-features">
                            <div class="platform-feature">
                                <i class="fas fa-check"></i>
                                <span>Kompatibel iOS 14.0+</span>
                            </div>
                            <div class="platform-feature">
                                <i class="fas fa-check"></i>
                                <span>Optimized untuk kamera smartphone</span>
                            </div>
                            <!-- <div class="platform-feature">
                                <i class="fas fa-check"></i>
                                <span>Integrasi dengan HealthKit</span>
                            </div> -->
                            <div class="platform-feature">
                                <i class="fas fa-check"></i>
                                <span>Privasi data terjamin</span>
                            </div>
                        </div>

                        <div class="platform-actions">
                            <!-- <a href="https://apps.apple.com/app/dr-dme-detection/id1234567890" target="_blank"
                                class="download-btn primary">
                                <i class="fab fa-app-store"></i>
                                App Store
                            </a> -->
                            <a href="assets/downloads/idrid-ios.ipa" class="download-btn secondary">
                                <i class="fas fa-download"></i>
                                Download IPA
                            </a>
                        </div>
                    </div>
                </div>
            </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <div class="footer-content">
                <div class="footer-logo">
                    <i class="fas fa-eye-medical"></i>
                    <div>
                        <h3>Retinopathy dan DME</h3>
                        <p>Sistem Deteksi Retinopathy dan DME menggunakan algoritma DenseNet-121</p>
                    </div>
                </div>

                <div class="footer-links">
                    <h4>Tautan Cepat</h4>
                    <ul>
                        <li><a href="#upload"><i class="fas fa-upload"></i> Analisis Gambar</a></li>
                        <li><a href="#teams"><i class="fas fa-users"></i> Teams</a></li>
                        <li><a href="#api"><i class="fas fa-code"></i> API Docs</a></li>
                    </ul>
                </div>

                <div class="footer-contact">
                    <h4>Informasi Kontak</h4>
                    <p><i class="fas fa-envelope"></i> neny@universitasbumigora.ac.id</p>
                    <p><i class="fas fa-envelope"></i> galih@universitasbumigora.ac.id</p>
                </div>

                <div class="footer-disclaimer">
                    <h4><i class="fas fa-exclamation-triangle"></i> Disclaimer</h4>
                    <p>Sistem ini untuk tujuan edukasi dan penelitian. Hasil bukan diagnosis medis. Selalu konsultasikan
                        dengan dokter spesialis.</p>
                </div>
            </div>

            <div class="footer-bottom">
                <p>&copy; 2024 Retinopathy & DME </p>
                <p>Powered by <i class="fas fa-heart" style="color: #ef4444;"></i> <a href="https://kodetr.com" style="color:#fff">Kodetr</a></p>
            </div>
        </div>
    </footer>

    <!-- Scripts -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js"></script>
    <script src="script.js"></script>
</body>

</html>
