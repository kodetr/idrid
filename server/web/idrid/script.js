// ============================================
// DR & DME DETECTION SYSTEM - MAIN JAVASCRIPT
// ============================================

$(document).ready(function () {
    console.log('Sistem Deteksi Retinopathy initialized');

    // Global variables
    let uploadedImage = null;
    let uploadedImageData = null;
    let testImageForAnalysis = null;
    const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

    // Initialize all components
    initUploadArea();
    initDemoSection();
    initContactForm();
    initSmoothScroll();
    initResponsiveNav();

    // ==================== UPLOAD AREA FUNCTIONS ====================

    function initUploadArea() {
        console.log('Initializing upload area...');

        const uploadArea = $('#uploadArea');
        const imageInput = $('#imageInput');
        const analyzeBtn = $('#analyzeBtn');
        const resetBtn = $('#resetBtn');
        const imagePreview = $('#imagePreview');

        // Ensure upload area is clickable
        uploadArea.css('cursor', 'pointer');

        // Click on upload area (excluding buttons/labels)
        uploadArea.on('click', function (e) {
            // Don't trigger if clicking on button or label
            if ($(e.target).is('button') || $(e.target).is('label') ||
                $(e.target).closest('button').length || $(e.target).closest('label').length) {
                return;
            }

            console.log('Upload area clicked');
            imageInput.click();
        });

        // File input change
        imageInput.on('change', function (e) {
            console.log('File input changed');
            handleFileSelect(e);
        });

        // Drag and drop functionality
        uploadArea.on('dragover', function (e) {
            e.preventDefault();
            e.stopPropagation();
            $(this).addClass('dragover');
        });

        uploadArea.on('dragenter', function (e) {
            e.preventDefault();
            e.stopPropagation();
            $(this).addClass('dragover');
        });

        uploadArea.on('dragleave', function (e) {
            e.preventDefault();
            e.stopPropagation();
            // Only remove if leaving the upload area completely
            if (!$(this).is(e.relatedTarget) && $(this).has(e.relatedTarget).length === 0) {
                $(this).removeClass('dragover');
            }
        });

        uploadArea.on('drop', function (e) {
            e.preventDefault();
            e.stopPropagation();
            $(this).removeClass('dragover');

            if (e.originalEvent.dataTransfer.files.length) {
                console.log('File dropped');
                handleFileSelect({
                    target: {
                        files: e.originalEvent.dataTransfer.files
                    }
                });
            }
        });

        // Reset button
        resetBtn.on('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            resetUpload();
        });

        // Analyze button
        analyzeBtn.on('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            analyzeImage();
        });
    }

    function handleFileSelect(event) {
        const file = event.target.files[0];
        if (!file) {
            console.log('No file selected');
            return;
        }

        console.log('Selected file:', file.name, 'Size:', file.size, 'Type:', file.type);

        // Validate file type
        if (!file.type.match('image.*')) {
            showError('File harus berupa gambar (JPG, PNG)');
            return;
        }

        // Validate file size
        if (file.size > MAX_FILE_SIZE) {
            showError('Ukuran file terlalu besar. Maksimal 5MB');
            return;
        }

        // Preview image
        const reader = new FileReader();
        reader.onload = function (e) {
            uploadedImage = file;
            uploadedImageData = e.target.result;
            testImageForAnalysis = null;
            window.testImageForAnalysis = null;
            showPreview(e.target.result);
            $('#analyzeBtn').prop('disabled', false).css('opacity', '1');

            showSuccess('Gambar berhasil diupload. Klik "Analisis dengan AI" untuk melanjutkan.');
        };

        reader.onerror = function () {
            showError('Gagal membaca file. Silakan coba lagi.');
        };

        reader.readAsDataURL(file);
    }

    function showPreview(imageSrc) {
        // Hapus element lama sepenuhnya
        const oldPreview = document.getElementById('imagePreview');
        if (oldPreview) {
            oldPreview.parentNode.removeChild(oldPreview);
        }

        // Buat element baru
        const newPreview = document.createElement('div');
        newPreview.id = 'imagePreview';
        newPreview.className = 'image-preview';

        // Buat gambar
        const img = document.createElement('img');
        img.src = imageSrc;
        img.id = 'previewImage';
        img.alt = 'Retina Preview';
        img.style.cssText = `
        max-width: 100%;
        max-height: 400px;
        border-radius: 12px;
        display: block;
        margin: 0 auto;
        box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    `;

        // Tambahkan gambar ke preview
        newPreview.appendChild(img);

        // Tambahkan ke DOM
        const uploadContainer = document.querySelector('.upload-container');
        const previewPosition = uploadContainer.querySelector('.image-preview');

        if (previewPosition) {
            uploadContainer.replaceChild(newPreview, previewPosition);
        } else {
            // Cari posisi setelah upload-area
            const uploadArea = uploadContainer.querySelector('.upload-area');
            uploadArea.parentNode.insertBefore(newPreview, uploadArea.nextSibling);
        }
    }

    function resetUpload() {
        console.log('Resetting upload...');

        $('#imageInput').val('');

        // Kembalikan ke placeholder
        $('#imagePreview').html(`
        <div class="preview-placeholder">
            <i class="fas fa-image"></i>
            <p>Preview gambar akan muncul di sini</p>
        </div>
    `);

        $('#analyzeBtn').prop('disabled', true).css('opacity', '0.5');
        $('#uploadArea').removeClass('dragover');

        // Clear semua image data
        uploadedImage = null;
        uploadedImageData = null;
        testImageForAnalysis = null;
        window.testImageForAnalysis = null; // Clear test image juga

        hideError();
        hideSuccess();

        console.log('Upload reset complete');
    }

    function analyzeImage() {
        const selectedTestImage = testImageForAnalysis || window.testImageForAnalysis;

        if (!uploadedImage && !selectedTestImage) {
            showError('Silakan pilih gambar terlebih dahulu');
            return;
        }

        console.log('Starting image analysis...');

        showLoading();

        const sendRequest = function (file) {
            const formData = new FormData();
            formData.append('file', file);

            $.ajax({
                url: 'https://kodetr-idrid.hf.space/api/predict',
                type: 'POST',
                data: formData,
                processData: false,
                contentType: false,
                timeout: 30000,
                beforeSend: function () {
                    console.log('Sending request to API...');
                },
                success: function (response) {
                    console.log('API Response:', response);
                    hideLoading();
                    handleAnalysisResponse(response);
                },
                error: function (xhr, status, error) {
                    console.error('API Error:', xhr, status, error);
                    hideLoading();

                    let errorMsg = 'Terjadi kesalahan saat menghubungi server';

                    if (xhr.responseJSON && xhr.responseJSON.error) {
                        errorMsg = xhr.responseJSON.error;
                    } else if (error === 'timeout') {
                        errorMsg = 'Waktu permintaan habis. Silakan coba lagi.';
                    } else if (xhr.status === 0) {
                        errorMsg = 'Tidak dapat terhubung ke server. Periksa koneksi internet Anda.';
                    }

                    showError(errorMsg);
                },
                complete: function () {
                    console.log('API request completed');
                }
            });
        };

        if (uploadedImage) {
            sendRequest(uploadedImage);
            return;
        }

        fetch(selectedTestImage.src)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
                }
                return response.blob();
            })
            .then(blob => {
                const name = (selectedTestImage.name && selectedTestImage.name.includes('.'))
                    ? selectedTestImage.name
                    : 'testing-image.jpg';
                const file = new File([blob], name, { type: blob.type || 'image/jpeg' });
                sendRequest(file);
            })
            .catch(error => {
                console.error('Error fetching test image:', error);
                hideLoading();
                showError('Gagal memuat gambar testing: ' + error.message);
            });
    }

    function handleAnalysisResponse(response) {
        if (!response.success) {
            showError(response.error || 'Terjadi kesalahan pada server');
            return;
        }

        // Show results section
        $('#results').show();

        // Scroll to results
        $('html, body').animate({
            scrollTop: $('#results').offset().top - 100
        }, 500);

        // Format and display results
        const resultsHtml = formatResults(response);
        $('.results-container').html(resultsHtml);

        // Save to sessionStorage for printing/downloading
        sessionStorage.setItem('lastAnalysis', JSON.stringify(response));
        sessionStorage.setItem('lastImage', uploadedImageData);

        console.log('Analysis results displayed');
    }

    function formatResults(data) {
        const dr = data.dr;
        const dme = data.dme;
        const timestamp = data.timestamp || new Date().toISOString();

        // Format timestamp
        const date = new Date(timestamp);
        const formattedDate = date.toLocaleDateString('id-ID', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });

        return `
            <div class="results-content">
                <div class="results-grid">
                    <div class="result-card" style="border-color: ${dr.color}">
                        <div class="card-header">
                            <h3><i class="fas fa-eye"></i> Diabetic Retinopathy (DR)</h3>
                            <span class="classification-badge" style="background: ${dr.color}20; color: ${dr.color}">
                                ${dr.name}
                            </span>
                        </div>
                        
                        <div class="confidence-meter">
                            <h4>Tingkat Kepercayaan:</h4>
                            <div class="meter-bar">
                                <div class="meter-fill" style="width: ${dr.confidence}%; background: ${dr.color};"></div>
                            </div>
                            <div class="meter-text">
                                <span>0%</span>
                                <strong>${dr.confidence.toFixed(1)}%</strong>
                                <span>100%</span>
                            </div>
                        </div>
                        
                        <div class="recommendation">
                            <h4><i class="fas fa-stethoscope"></i> Rekomendasi Klinis:</h4>
                            <p>${dr.recommendation}</p>
                        </div>
                    </div>
                    
                    <div class="result-card" style="border-color: ${dme.color}">
                        <div class="card-header">
                            <h3><i class="fas fa-eye"></i> Diabetic Macular Edema (DME)</h3>
                            <span class="classification-badge" style="background: ${dme.color}20; color: ${dme.color}">
                                ${dme.name}
                            </span>
                        </div>
                        
                        <div class="confidence-meter">
                            <h4>Tingkat Kepercayaan:</h4>
                            <div class="meter-bar">
                                <div class="meter-fill" style="width: ${dme.confidence}%; background: ${dme.color};"></div>
                            </div>
                            <div class="meter-text">
                                <span>0%</span>
                                <strong>${dme.confidence.toFixed(1)}%</strong>
                                <span>100%</span>
                            </div>
                        </div>
                        
                        <div class="recommendation">
                            <h4><i class="fas fa-stethoscope"></i> Rekomendasi Klinis:</h4>
                            <p>${dme.recommendation}</p>
                        </div>
                    </div>
                </div>
                
                <div class="action-buttons">
                    <button onclick="printResults()" class="btn-primary">
                        <i class="fas fa-print"></i> Cetak Hasil
                    </button>
                    <button onclick="downloadResults()" class="btn-secondary">
                        <i class="fas fa-download"></i> Download JSON
                    </button>
                    <button onclick="resetAndNew()" class="btn-secondary">
                        <i class="fas fa-redo"></i> Analisis Baru
                    </button>
                    <button onclick="shareResults()" class="btn-secondary">
                        <i class="fas fa-share"></i> Bagikan
                    </button>
                </div>
                
                <div class="disclaimer">
                    <h4><i class="fas fa-exclamation-triangle"></i> Disclaimer Medis</h4>
                    <p>Hasil ini merupakan prediksi AI dan <strong>bukan diagnosis medis</strong>. Sistem ini dirancang untuk tujuan penelitian dan edukasi. Untuk diagnosis yang akurat dan penanganan lebih lanjut, konsultasikan dengan dokter spesialis mata.</p>
                </div>
            </div>
        `;
    }

    // ==================== DEMO SECTION FUNCTIONS ====================

    function initDemoSection() {
        console.log('Initializing demo section...');

        $('.demo-btn').on('click', function () {
            const imageName = $(this).data('image');
            loadDemoImage(imageName);

            // Update active button
            $('.demo-btn').removeClass('active');
            $(this).addClass('active');
        });

        $('#runDemoBtn').on('click', function () {
            runDemoAnalysis();
        });
    }

    function loadDemoImage(imageName) {
        console.log('Loading demo image:', imageName);

        // Show demo section if hidden
        $('#demo').show();

        // Load image
        $('#demoImage').attr('src', `assets/images/examples/${imageName}`)
            .on('load', function () {
                console.log('Demo image loaded');
            })
            .on('error', function () {
                console.error('Failed to load demo image');
                $(this).attr('src', 'assets/images/placeholder.jpg');
            });
    }

    function runDemoAnalysis() {
        console.log('Running demo analysis...');

        showLoading();

        // Simulate API call with demo data
        setTimeout(() => {
            hideLoading();

            const demoResponse = {
                success: true,
                timestamp: new Date().toISOString(),
                dr: {
                    name: "Moderate",
                    confidence: 78.5,
                    color: "#f97316",
                    recommendation: "Disarankan kontrol gula darah secara ketat dan pemeriksaan mata berkala setiap 6 bulan."
                },
                dme: {
                    name: "Low Risk",
                    confidence: 65.2,
                    color: "#f59e0b",
                    recommendation: "Perlu observasi ketat dan pemeriksaan lanjutan untuk mencegah progresivitas."
                }
            };

            // Show results section
            $('#results').show();

            // Scroll to results
            $('html, body').animate({
                scrollTop: $('#results').offset().top - 100
            }, 500);

            // Format and display results
            const resultsHtml = formatResults(demoResponse);
            $('.results-container').html(resultsHtml);

            console.log('Demo analysis complete');

        }, 2000); // 2 second delay for simulation
    }

    // ==================== UTILITY FUNCTIONS ====================

    function initSmoothScroll() {
        // Smooth scrolling for anchor links
        $('a[href^="#"]').on('click', function (e) {
            if (this.hash !== "") {
                e.preventDefault();

                const hash = this.hash;

                $('html, body').animate({
                    scrollTop: $(hash).offset().top - 100
                }, 800);
            }
        });
    }

    function initResponsiveNav() {
        // Add mobile menu toggle if needed
        const windowWidth = $(window).width();

        if (windowWidth < 768) {
            // Add mobile menu button
            // const menuButton = $('<button class="mobile-menu-btn"><i class="fas fa-bars"></i></button>');
            // $('.header .container').append(menuButton);

            menuButton.on('click', function () {
                $('nav ul').toggleClass('show');
            });

            // Close menu when clicking outside
            $(document).on('click', function (e) {
                if (!$(e.target).closest('nav').length && !$(e.target).closest('.mobile-menu-btn').length) {
                    $('nav ul').removeClass('show');
                }
            });
        }
    }

    function showLoading() {
        $('#loadingOverlay').fadeIn();
        console.log('Loading shown');
    }

    function hideLoading() {
        $('#loadingOverlay').fadeOut();
        console.log('Loading hidden');
    }

    function showError(message) {
        const errorDiv = $('#errorMessage');
        errorDiv.html(`
            <i class="fas fa-exclamation-circle"></i>
            <strong>Error:</strong> ${message}
        `).addClass('show');

        // Auto hide after 5 seconds
        setTimeout(hideError, 5000);

        console.error('Error:', message);
    }

    function hideError() {
        $('#errorMessage').removeClass('show');
    }

    function showSuccess(message) {
        const successDiv = $('#successMessage');
        successDiv.html(`
            <i class="fas fa-check-circle"></i>
            ${message}
        `).addClass('show');

        // Auto hide after 5 seconds
        setTimeout(hideSuccess, 5000);

        console.log('Success:', message);
    }

    function hideSuccess() {
        $('#successMessage').removeClass('show');
    }

    // ==================== GLOBAL FUNCTIONS ====================

    window.showContact = function () {
        $('#contactModal').addClass('show');
        $('#contactName').focus();
    };

    window.closeContact = function () {
        $('#contactModal').removeClass('show');
    };

    window.printResults = function () {
        window.print();
    };

    window.downloadResults = function () {
        const results = sessionStorage.getItem('lastAnalysis');
        if (!results) {
            showError('Tidak ada hasil yang tersedia untuk diunduh');
            return;
        }

        const data = JSON.parse(results);
        const dataStr = JSON.stringify(data, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);

        const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
        const exportFileDefaultName = `hasil_analisis_${timestamp}.json`;

        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();

        console.log('Results downloaded');
    };

    window.resetAndNew = function () {
        resetUpload();
        $('#results').hide();

        // Scroll to upload section
        $('html, body').animate({
            scrollTop: $('#upload').offset().top - 100
        }, 500);

        console.log('Reset for new analysis');
    };

    window.shareResults = function () {
        const results = sessionStorage.getItem('lastAnalysis');
        if (!results) {
            showError('Tidak ada hasil yang tersedia untuk dibagikan');
            return;
        }

        const data = JSON.parse(results);
        const text = `Hasil Analisis DR & DME:\nDR: ${data.dr.name} (${data.dr.confidence.toFixed(1)}%)\nDME: ${data.dme.name} (${data.dme.confidence.toFixed(1)}%)`;

        if (navigator.share) {
            navigator.share({
                title: 'Hasil Analisis DR & DME',
                text: text,
                url: window.location.href
            }).then(() => {
                console.log('Results shared successfully');
            }).catch((error) => {
                console.error('Error sharing:', error);
                copyToClipboard(text);
            });
        } else {
            copyToClipboard(text);
        }
    };

    function copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(() => {
            showSuccess('Hasil disalin ke clipboard');
        }).catch((error) => {
            console.error('Copy failed:', error);
            showError('Gagal menyalin ke clipboard');
        });
    }

    // ==================== EVENT LISTENERS ====================

    // Close modal when clicking outside
    $(window).on('click', function (e) {
        if ($(e.target).is('#contactModal')) {
            closeContact();
        }
    });

    // Close modal with Escape key
    $(document).on('keydown', function (e) {
        if (e.key === 'Escape') {
            closeContact();
        }
    });

    // Handle window resize
    $(window).on('resize', function () {
        initResponsiveNav();
    });

    // Initialize on load
    console.log('System initialization complete');

    // Test API connection
    testAPIConnection();
});

function testAPIConnection() {
    console.log('Testing API connection...');

    $.ajax({
        url: 'api.php?action=test',
        type: 'GET',
        timeout: 5000,
        success: function (response) {
            console.log('API Test Success:', response);
        },
        error: function (xhr, status, error) {
            console.warn('API Test Warning:', error);
        }
    });
}

// ==================== TESTING DATA FUNCTIONS ====================

const testData = [
    {
        id: 1,
        name: "Testing 1",
        image: "assets/images/testing/IDRiD_001test.jpg",
    },
    {
        id: 2,
        name: "Testing 2",
        image: "assets/images/testing/IDRiD_004test.jpg",
    },
    {
        id: 3,
        name: "Testing 3",
        image: "assets/images/testing/IDRiD_005test.jpg",
    },
    {
        id: 4,
        name: "Testing 4",
        image: "assets/images/testing/IDRiD_006test.jpg",
    },
    {
        id: 5,
        name: "Testing 5",
        image: "assets/images/testing/IDRiD_007test.jpg",
    },
    {
        id: 6,
        name: "Testing 6",
        image: "assets/images/testing/IDRiD_008test.jpg",
    },
    {
        id: 7,
        name: "Testing 7",
        image: "assets/images/testing/IDRiD_009test.jpg",
    },
    {
        id: 8,
        name: "Testing 8",
        image: "assets/images/testing/IDRiD_010test.jpg",
    },
    {
        id: 9,
        name: "Testing 9",
        image: "assets/images/testing/IDRiD_011test.jpg",
    },
    {
        id: 10,
        name: "Testing 10",
        image: "assets/images/testing/IDRiD_012test.jpg",
    },
];

// Initialize testing section
function initTestingSection() {
    console.log('Initializing testing section...');

    // Load test data
    loadTestData();

    // Initialize navigation
    initTestNavigation();
}

// Load test data into horizontal list
function loadTestData() {
    const testingList = $('#testingList');

    if (testingList.length === 0) {
        console.error('Testing list element not found');
        return;
    }

    // Clear existing content
    testingList.empty();

    // Add test case items
    testData.forEach((test, index) => {
        const testCaseHtml = createTestCaseHtml(test, index);
        testingList.append(testCaseHtml);
        
    });

    console.log(`Loaded ${testData.length} test cases`);
}

// Create HTML for a test case (SIMPLE VERSION)
function createTestCaseHtml(test, index) {
    return `
        <div class="test-case-item" data-id="${test.id}" data-index="${index}">
            <div class="test-case-image">
                <img src="${test.image}" alt="${test.name}" 
                     onerror="this.src='assets/images/placeholder.jpg'">
            </div>
            
            <div class="test-case-content">
                <div class="test-case-title">
                    <h3>${test.name}</h3>
                </div>
                
                <div class="test-case-actions">
                    <button class="test-case-btn btn-test" onclick="runTest(${test.id})">
                        <i class="fas fa-play"></i> Test
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Initialize navigation controls
function initTestNavigation() {
    const testingList = $('#testingList');
    const prevBtn = $('#prevBtn');
    const nextBtn = $('#nextBtn');
    const dotsContainer = $('#dotsContainer');

    if (testingList.length === 0) return;

    const itemWidth = 180 + 24; // width + gap (disederhanakan)
    const visibleItems = Math.floor(testingList.width() / itemWidth);
    const totalItems = testData.length;
    let currentPosition = 0;

    // Create dots indicator
    dotsContainer.empty();
    for (let i = 0; i < Math.ceil(totalItems / visibleItems); i++) {
        const dot = $('<div class="dot"></div>');
        if (i === 0) dot.addClass('active');

        dot.on('click', function () {
            currentPosition = i * itemWidth * visibleItems;
            testingList.animate({ scrollLeft: currentPosition }, 500);
            updateDots(i);
            updateNavButtons();
        });

        dotsContainer.append(dot);
    }

    // Previous button
    prevBtn.on('click', function () {
        if (currentPosition > 0) {
            currentPosition -= itemWidth * visibleItems;
            if (currentPosition < 0) currentPosition = 0;

            testingList.animate({ scrollLeft: currentPosition }, 500);

            const activeDot = Math.floor(currentPosition / (itemWidth * visibleItems));
            updateDots(activeDot);
            updateNavButtons();
        }
    });

    // Next button
    nextBtn.on('click', function () {
        const maxScroll = testingList[0].scrollWidth - testingList.width();

        if (currentPosition < maxScroll) {
            currentPosition += itemWidth * visibleItems;
            if (currentPosition > maxScroll) currentPosition = maxScroll;

            testingList.animate({ scrollLeft: currentPosition }, 500);

            const activeDot = Math.floor(currentPosition / (itemWidth * visibleItems));
            updateDots(activeDot);
            updateNavButtons();
        }
    });

    // Update dots active state
    function updateDots(activeIndex) {
        dotsContainer.find('.dot').removeClass('active');
        dotsContainer.find('.dot').eq(activeIndex).addClass('active');
    }

    // Update navigation buttons state
    function updateNavButtons() {
        const maxScroll = testingList[0].scrollWidth - testingList.width();

        prevBtn.prop('disabled', currentPosition <= 0);
        nextBtn.prop('disabled', currentPosition >= maxScroll);

        if (currentPosition <= 0) {
            prevBtn.css('opacity', '0.5');
        } else {
            prevBtn.css('opacity', '1');
        }

        if (currentPosition >= maxScroll) {
            nextBtn.css('opacity', '0.5');
        } else {
            nextBtn.css('opacity', '1');
        }
    }

    // Initial update
    updateNavButtons();

    // Auto-scroll on mouse wheel
    testingList.on('wheel', function (e) {
        e.preventDefault();
        const delta = e.originalEvent.deltaY;
        this.scrollLeft += delta;
        currentPosition = this.scrollLeft;

        const activeDot = Math.floor(currentPosition / (itemWidth * visibleItems));
        updateDots(activeDot);
        updateNavButtons();
    });
}

// Run test with specific test case - LANGSUNG ANALISIS
function runTest(testId) {
    const test = testData.find(t => t.id === testId);
    if (!test) {
        showError('Data testing tidak ditemukan');
        return;
    }

    console.log(`Running test: ${test.name}`);
    console.log(`Image: ${test.image}`);

    // Tampilkan gambar di preview area
    showTestImage(test.image, test.name);

    // Simpan sebagai uploaded image untuk analisis
    saveTestImageForAnalysis(test.image, test.name);

    // Scroll ke upload section
    $('html, body').animate({
        scrollTop: $('#upload').offset().top - 80
    }, 800);

    // Enable analyze button
    $('#analyzeBtn').prop('disabled', false).css('opacity', '1');

    // Show success message
    showSuccess(`Gambar ${test.name} siap dianalisis!`);
}

// function runTest(testId) {
//     const test = testData.find(t => t.id === testId);
//     if (!test) {
//         showError('Data testing tidak ditemukan');
//         return;
//     }

//     console.log(`Running test: ${test.name}`);
//     console.log(`Image: ${test.image}`);

//     // Tampilkan gambar di preview area
//     showTestImage(test.image, test.name);

//     // Set global variables untuk test image
//     testImageForAnalysis = {
//         src: test.image,
//         name: test.name
//     };
    
//     // Juga set uploadedImageData untuk kompatibilitas dengan fungsi lain
//     uploadedImageData = test.image;
//     uploadedImage = null; // Karena ini bukan uploaded file

//     // Scroll ke upload section
//     $('html, body').animate({
//         scrollTop: $('#upload').offset().top - 80
//     }, 800);

//     // Enable analyze button
//     $('#analyzeBtn').prop('disabled', false).css('opacity', '1').addClass('active');

//     // Show success message
//     showSuccess(`Gambar ${test.name} siap dianalisis!`);
    
//     console.log('Test image set:', testImageForAnalysis);
// }

// Tampilkan gambar test di preview area
function showTestImage(imageSrc, imageName) {
    const preview = $('#imagePreview');

    // Clear semua content
    preview.empty();

    // Buat dan tambahkan gambar
    const img = $(`
        <img src="${imageSrc}" id="previewImage" alt="${imageName}"
             style="max-width:100%; max-height:400px; border-radius:12px;
                    display:block; margin:20px auto;"
             onerror="this.src='assets/images/placeholder.jpg'">
    `);

    preview.append(img);
}

// function showTestImage(imageSrc, imageName) {
//     const preview = $('#imagePreview');
//     const imagePreview = $('#previewImage');
    
//     // Clear semua content
//     preview.empty();

//     // Buat dan tambahkan gambar
//     const img = $(`
//         <img src="${imageSrc}" id="previewImage" alt="${imageName}"
//              style="max-width:100%; max-height:400px; border-radius:12px;
//                     display:block; margin:20px auto;"
//              onerror="handleImageError(this)">
//     `);

//     preview.append(img);
    
//     // Tambahkan handler untuk error
//     function handleImageError(imgElement) {
//         console.error('Failed to load image:', imageSrc);
//         imgElement.src = 'assets/images/placeholder.jpg';
//         showWarning('Gambar tidak dapat dimuat, menggunakan placeholder');
//     }
// }

// Simpan gambar test untuk analisis
function saveTestImageForAnalysis(imageSrc, imageName) {
    // Simpan reference ke global variable
    window.testImageForAnalysis = {
        src: imageSrc,
        name: imageName,
        isTest: true
    };

    console.log('Test image saved for analysis:', imageName);
}

// Fungsi untuk reset state
function resetImageSelection() {
    uploadedImage = null;
    uploadedImageData = null;
    testImageForAnalysis = null;
    $('#analyzeBtn').prop('disabled', true).css('opacity', '0.5').removeClass('active');
}

// Update fungsi analyzeImage untuk handle test image
// function analyzeImage() {
//     // Cek apakah ada uploaded image atau test image
//     let imageToAnalyze;

//     if (window.testImageForAnalysis) {
//         // Gunakan test image
//         console.log('Using test image for analysis:', window.testImageForAnalysis.name);
//         imageToAnalyze = window.testImageForAnalysis;
//     } else if (uploadedImage) {
//         // Gunakan uploaded image
//         console.log('Using uploaded image for analysis');
//         imageToAnalyze = {
//             src: uploadedImageData,
//             name: uploadedImage.name,
//             isTest: false
//         };
//     } else {
//         showError('Silakan pilih gambar terlebih dahulu');
//         return;
//     }

//     console.log('Starting image analysis...');

//     showLoading();

//     if (imageToAnalyze.isTest) {
//         // Untuk test image, gunakan fetch untuk mendapatkan file
//         fetch(imageToAnalyze.src)
//             .then(response => response.blob())
//             .then(blob => {
//                 const file = new File([blob], imageToAnalyze.name, { type: blob.type });
//                 sendImageForAnalysis(file);
//             })
//             .catch(error => {
//                 console.error('Error fetching test image:', error);
//                 hideLoading();
//                 showError('Gagal memuat gambar testing');
//             });
//     } else {
//         // Untuk uploaded image langsung
//         sendImageForAnalysis(uploadedImage);
//     }
// 
// }

function analyzeImage() {
    console.log('Analyze button clicked');
    
    // Debug logging
    console.log('uploadedImage:', uploadedImage);
    console.log('uploadedImageData:', uploadedImageData);
    console.log('testImageForAnalysis:', testImageForAnalysis);
    
    // Cek apakah ada gambar yang dipilih (baik uploaded atau test)
    if (!uploadedImage && !testImageForAnalysis) {
        console.error('No image selected for analysis');
        showError('Silakan pilih gambar terlebih dahulu');
        return;
    }

    console.log('Starting image analysis...');
    showLoading();

    // Tentukan sumber gambar
    if (testImageForAnalysis) {
        // Gunakan test image
        console.log('Analyzing test image:', testImageForAnalysis.name);
        
        fetch(testImageForAnalysis.src)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
                }
                return response.blob();
            })
            .then(blob => {
                console.log('Fetched blob:', blob);
                const file = new File([blob], testImageForAnalysis.name, { 
                    type: blob.type || 'image/jpeg' 
                });
                console.log('Created file:', file);
                sendImageForAnalysis(file);
            })
            .catch(error => {
                console.error('Error fetching test image:', error);
                hideLoading();
                showError('Gagal memuat gambar testing: ' + error.message);
            });
            
    } else if (uploadedImage) {
        // Gunakan uploaded image
        console.log('Analyzing uploaded image:', uploadedImage.name);
        sendImageForAnalysis(uploadedImage);
    }
}

// Fungsi untuk mengirim gambar ke API
function sendImageForAnalysis(file) {
    // Create FormData
    const formData = new FormData();
    formData.append('file', file);

    // Send to API
    $.ajax({
        url: 'https://kodetr-idrid.hf.space/api/predict',
        type: 'POST',
        data: formData,
        processData: false,
        contentType: false,
        timeout: 30000,
        beforeSend: function () {
            console.log('Sending request to API...');
        },
        success: function (response) {
            console.log('API Response:', response);
            hideLoading();
            handleAnalysisResponse(response);
        },
        error: function (xhr, status, error) {
            console.error('API Error:', xhr, status, error);
            hideLoading();

            let errorMsg = 'Terjadi kesalahan saat menghubungi server';

            if (xhr.responseJSON && xhr.responseJSON.error) {
                errorMsg = xhr.responseJSON.error;
            } else if (error === 'timeout') {
                errorMsg = 'Waktu permintaan habis. Silakan coba lagi.';
            } else if (xhr.status === 0) {
                errorMsg = 'Tidak dapat terhubung ke server. Periksa koneksi internet Anda.';
            }

            showError(errorMsg);
        },
        complete: function () {
            console.log('API request completed');
        }
    });
}

// Initialize on document ready
$(document).ready(function () {
    // Initialize testing section
    initTestingSection();

    // Add smooth scroll to testing section
    // $('a[href="#testing"]').on('click', function (e) {
    //     if (this.hash !== "") {
    //         e.preventDefault();
    //         $('html, body').animate({
    //             scrollTop: $(this.hash).offset().top - 80
    //         }, 800);
    //     }
    // });
    
     // Reset button state awal
    $('#analyzeBtn').prop('disabled', true).css('opacity', '0.5');
    
    // Event handler untuk clear/upload baru
    $('#clearBtn').on('click', function() {
        resetImageSelection();
        $('#imagePreview').empty();
        showInfo('Gambar telah dihapus');
    });
});

// ==================== DOWNLOAD APP FUNCTIONS ====================

function initDownloadSection() {
    console.log('Initializing download section...');

    // Add click events to platform cards
    $('#androidCard').on('click', function (e) {
        if (!$(e.target).closest('a').length) {
            window.open('https://play.google.com/store/apps/details?id=com.drdme.detection', '_blank');
        }
    });

    $('#iosCard').on('click', function (e) {
        if (!$(e.target).closest('a').length) {
            window.open('https://apps.apple.com/app/dr-dme-detection/id1234567890', '_blank');
        }
    });

    // Add download tracking
    $('.download-btn').on('click', function (e) {
        const platform = $(this).closest('.platform-card').attr('id');
        const type = $(this).hasClass('primary') ? 'store' : 'direct';

        trackDownload(platform, type);
    });
}

function trackDownload(platform, type) {
    console.log(`Download tracked: ${platform} - ${type}`);

    // Simpan ke localStorage
    const downloads = JSON.parse(localStorage.getItem('app_downloads') || '{}');
    const today = new Date().toISOString().split('T')[0];

    if (!downloads[today]) {
        downloads[today] = {};
    }

    if (!downloads[today][platform]) {
        downloads[today][platform] = 0;
    }

    downloads[today][platform]++;

    localStorage.setItem('app_downloads', JSON.stringify(downloads));

    // Tampilkan konfirmasi
    showDownloadConfirmation(platform);
}

function showDownloadConfirmation(platform) {
    const platformName = platform === 'androidCard' ? 'Android' : 'iOS';

    const modalHtml = `
        <div class="modal show" id="downloadModal">
            <div class="modal-content" style="max-width: 400px;">
                <div class="modal-header">
                    <h3><i class="fas fa-download"></i> Download Aplikasi</h3>
                    <button class="modal-close" onclick="closeDownloadModal()">&times;</button>
                </div>
                <div class="modal-body">
                    <div style="text-align: center; padding: 2rem 0;">
                        <div style="font-size: 4rem; color: #4f46e5; margin-bottom: 1rem;">
                            <i class="fas fa-check-circle"></i>
                        </div>
                        <h4 style="margin-bottom: 1rem;">Download Dimulai!</h4>
                        <p style="color: #6b7280;">
                            Aplikasi ${platformName} sedang diunduh. 
                            Silakan instal setelah download selesai.
                        </p>
                        
                        <div style="margin-top: 2rem; padding: 1rem; background: #f8fafc; border-radius: 12px;">
                            <h5 style="margin-bottom: 0.5rem; color: #374151;">Tips Instalasi:</h5>
                            <ul style="text-align: left; color: #6b7280; font-size: 0.875rem;">
                                <li>Izinkan instalasi dari sumber tidak dikenal (Android)</li>
                                <li>Trust developer pada pengaturan iOS</li>
                                <li>Berikan izin kamera saat pertama kali buka</li>
                                <li>Gunakan koneksi stabil untuk download</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div style="text-align: center; margin-top: 2rem;">
                        <button class="btn-primary" onclick="closeDownloadModal()">
                            <i class="fas fa-check"></i> Mengerti
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;

    $('body').append(modalHtml);
}

function closeDownloadModal() {
    $('#downloadModal').remove();
}

// Check if user is on mobile device
function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// Auto-detect device and highlight relevant platform
function highlightRelevantPlatform() {
    if (isMobileDevice()) {
        const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
        const isAndroid = /Android/i.test(navigator.userAgent);

        if (isIOS) {
            $('#iosCard').css({
                'border': '2px solid rgba(59, 130, 246, 0.5)',
                'box-shadow': '0 0 20px rgba(59, 130, 246, 0.3)'
            });

            // Scroll to iOS card
            $('html, body').animate({
                scrollTop: $('#iosCard').offset().top - 100
            }, 1000);

        } else if (isAndroid) {
            $('#androidCard').css({
                'border': '2px solid rgba(16, 185, 129, 0.5)',
                'box-shadow': '0 0 20px rgba(16, 185, 129, 0.3)'
            });

            // Scroll to Android card
            $('html, body').animate({
                scrollTop: $('#androidCard').offset().top - 100
            }, 1000);
        }
    }
}

// Initialize on document ready
$(document).ready(function () {
    // Initialize download section
    initDownloadSection();

    // Auto-highlight relevant platform on mobile
    highlightRelevantPlatform();

    // Add smooth scroll
    $('a[href="#download"]').on('click', function (e) {
        if (this.hash !== "") {
            e.preventDefault();
            $('html, body').animate({
                scrollTop: $(this.hash).offset().top - 80
            }, 800);
        }
    });
});

// ==================== TEAMS SECTION FUNCTIONS ====================

// Data tim dengan berbagai departemen
const teamData = [
    {
        id: 1,
        name: "Dr. Neny Sulistianingsih, M.Kom",
        title: "Lead AI Researcher",
        image: "assets/images/teams/neny.jpg",
        bio: "Ahli Data Mining dengan spesialisasi Natural Language Processing (NLP).",
        department: "ai",
        role: "AI Research Lead",
        skills: ["Data Mining", "Big Data", "NLP", "Python"],
        experience: "15 years",
        education: "S3 Universitas Gajah Mada",
        email: "neny@universitasbumigora.ac.id",
        linkedin: null,
        github: null,
        twitter: null
    },
    {
        id: 2,
        name: "Dr. Galih Hendro Martono, M.Kom",
        title: "Lead AI Researcher",
        image: "assets/images/teams/galih.jpg",
        bio: "Ahli Data mining dengan spesialisasi computer Science.",
        department: "ai",
        role: "AI Research Lead",
        skills: ["Data Mining", "Big Data", "Computer Science", "Expert System", "Python"],
        experience: "15 years",
        education: "S3 Universitas Gajah Mada",
        email: "galih@universitasbumigora.ac.id",
        linkedin: null,
        github: null,
        twitter: null
    },
    {
        id: 3,
        name: "Tanwir, M.Kom",
        title: "Full Stack Developer",
        image: "assets/images/teams/tanwir.png",
        bio: "Developer full stack dengan fokus pada sistem web dan mobile. Bertanggung jawab untuk frontend dan backend sistem.",
        department: "development",
        role: "Developer",
        skills: ["Dart", "PHP", "Kotlin", "Java", "Golang", "Python", "Data Science", "API Development"],
        experience: "8 years",
        education: "Universitas Bumigora",
        email: "tanwir@universitasbumigora.ac.id",
        linkedin: "",
        github: "https://github.com/kodetr",
        twitter: ""
    },
];

// Initialize teams section
function initTeamsSection() {
    console.log('Initializing teams section...');

    // Load team data
    loadTeamData('all');

    // Initialize tabs
    initTeamTabs();

    // Update statistics
    updateTeamStats();

}

// Load team data based on department
function loadTeamData(department) {
    const teamsGrid = $('#teamsGrid');

    if (teamsGrid.length === 0) {
        console.error('Teams grid element not found');
        return;
    }

    // Clear existing content
    teamsGrid.empty();

    // Filter team data
    const filteredTeams = department === 'all'
        ? teamData
        : teamData.filter(member => member.department === department);

    // Add team members
    filteredTeams.forEach(member => {
        const teamCardHtml = createTeamCardHtml(member);
        teamsGrid.append(teamCardHtml);
    });

    console.log(`Loaded ${filteredTeams.length} team members for department: ${department}`);
}

// Create HTML for a team card
function createTeamCardHtml(member) {
    const roleColor = getRoleColor(member.role);
    const departmentIcon = getDepartmentIcon(member.department);

    return `
        <div class="team-card" data-id="${member.id}" data-department="${member.department}">
            <div class="team-image">
                <img src="${member.image}" alt="${member.name}" 
                     onerror="this.src='assets/images/placeholder-avatar.jpg'">
                <div class="team-role-badge" style="background: ${roleColor}">
                    ${member.role}
                </div>
            </div>
            
            <div class="team-content">
                <div class="team-info">
                    <h3 class="team-name">${member.name}</h3>
                    <div class="team-title">
                        <i class="${departmentIcon}"></i> ${member.title}
                    </div>
                    <p class="team-bio">${member.bio}</p>
                </div>
                
                <div class="team-skills">
                    ${member.skills.map(skill => `
                        <span class="skill-tag ${getSkillClass(skill)}">${skill}</span>
                    `).join('')}
                </div>
                
                <div class="team-social">
                    ${member.linkedin ? `
                        <a href="${member.linkedin}" target="_blank" class="social-link linkedin" title="LinkedIn">
                            <i class="fab fa-linkedin-in"></i>
                        </a>
                    ` : ''}
                    
                    ${member.github ? `
                        <a href="${member.github}" target="_blank" class="social-link github" title="GitHub">
                            <i class="fab fa-github"></i>
                        </a>
                    ` : ''}
                    
                    ${member.twitter ? `
                        <a href="${member.twitter}" target="_blank" class="social-link twitter" title="Twitter">
                            <i class="fab fa-twitter"></i>
                        </a>
                    ` : ''}
                    
                    <a href="mailto:${member.email}" class="social-link email" title="Email">
                        <i class="fas fa-envelope"></i>
                    </a>
                </div>
            </div>
        </div>
    `;
}

// Get role color
function getRoleColor(role) {
    const colors = {
        'Medical Director': '#ef4444',
        'AI Research Lead': '#8b5cf6',
        'Senior Developer': '#3b82f6',
        'Research Scientist': '#10b981',
        'UI/UX Designer': '#f59e0b',
        'Data Scientist': '#6366f1',
        'Clinical Researcher': '#ec4899',
        'DevOps Engineer': '#14b8a6'
    };
    return colors[role] || '#6b7280';
}

// Get department icon
function getDepartmentIcon(department) {
    const icons = {
        'medical': 'fas fa-stethoscope',
        'ai': 'fas fa-brain',
        'development': 'fas fa-code',
        'research': 'fas fa-flask'
    };
    return icons[department] || 'fas fa-user';
}

// Get skill class
function getSkillClass(skill) {
    const skillMap = {
        'Ophthalmology': 'med',
        'Diabetic Retinopathy': 'med',
        'Clinical Validation': 'med',
        'Medical Research': 'med',
        'Deep Learning': 'ai',
        'Computer Vision': 'ai',
        'Medical AI': 'ai',
        'TensorFlow': 'ai',
        'PyTorch': 'ai',
        'Data Analysis': 'research',
        'Statistics': 'research',
        'Clinical Trials': 'research',
        'Research Methodology': 'research',
        'JavaScript': 'dev',
        'React': 'dev',
        'Node.js': 'dev',
        'PHP': 'dev',
        'API Development': 'dev',
        'UI/UX Design': 'dev',
        'Figma': 'dev',
        'User Research': 'dev',
        'Python': 'ai',
        'Data Preprocessing': 'ai',
        'MLOps': 'ai',
        'Cloud Computing': 'dev',
        'Big Data': 'ai',
        'Medical Ethics': 'med',
        'Patient Safety': 'med',
        'Regulatory Compliance': 'med',
        'Docker': 'dev',
        'Kubernetes': 'dev',
        'AWS': 'dev',
        'CI/CD': 'dev',
        'System Architecture': 'dev'
    };
    return skillMap[skill] || '';
}

// Initialize team tabs
function initTeamTabs() {
    const tabs = $('#teamTabs .tab-btn');

    tabs.on('click', function () {
        const department = $(this).data('department');

        // Update active tab
        tabs.removeClass('active');
        $(this).addClass('active');

        // Load team data for department
        loadTeamData(department);
    });
}

// Update team statistics
function updateTeamStats() {
    // Calculate statistics
    const totalMembers = teamData.length;
    const phdCount = teamData.filter(m => m.education.includes('PhD') || m.education.includes('Dr')).length;
    const totalExperience = teamData.reduce((sum, m) => {
        const years = parseInt(m.experience) || 0;
        return sum + years;
    }, 0);

    // Update DOM
    $('#totalMembers').text(totalMembers);
    // $('#phdCount').text(phdCount);
    $('#phdCount').text('2');
    $('#projectYears').text(totalExperience);
    $('#publicationCount').text('30+'); // Hardcoded for now
}


// Show team member details in modal
function showTeamMember(memberId) {
    const member = teamData.find(m => m.id === memberId);
    if (!member) return;

    const modalHtml = `
        <div class="modal show team-modal" id="teamModal">
            <div class="modal-content">
                <div class="modal-header">
                    <h3><i class="fas fa-user"></i> Detail Anggota Tim</h3>
                    <button class="modal-close" onclick="closeTeamModal()">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="team-modal-content">
                        <div class="team-modal-image">
                            <img src="${member.image}" alt="${member.name}" 
                                 onerror="this.src='assets/images/placeholder-avatar.jpg'">
                        </div>
                        
                        <div class="team-modal-info">
                            <h3>${member.name}</h3>
                            <div class="team-modal-title">
                                <i class="${getDepartmentIcon(member.department)}"></i> ${member.title}
                            </div>
                            
                            <div class="team-modal-details">
                                <div class="detail-item">
                                    <i class="fas fa-briefcase"></i>
                                    <span><strong>Posisi:</strong> ${member.role}</span>
                                </div>
                                <div class="detail-item">
                                    <i class="fas fa-clock"></i>
                                    <span><strong>Pengalaman:</strong> ${member.experience}</span>
                                </div>
                                <div class="detail-item">
                                    <i class="fas fa-graduation-cap"></i>
                                    <span><strong>Pendidikan:</strong> ${member.education}</span>
                                </div>
                                <div class="detail-item">
                                    <i class="fas fa-envelope"></i>
                                    <span><strong>Email:</strong> ${member.email}</span>
                                </div>
                            </div>
                            
                            <div class="team-modal-skills">
                                <h4>Keahlian</h4>
                                <div class="team-skills">
                                    ${member.skills.map(skill => `
                                        <span class="skill-tag ${getSkillClass(skill)}">${skill}</span>
                                    `).join('')}
                                </div>
                            </div>
                            
                            <p style="color: #6b7280; line-height: 1.6; margin-bottom: 2rem;">
                                ${member.bio}
                            </p>
                            
                            <div class="team-social">
                                ${member.linkedin ? `
                                    <a href="${member.linkedin}" target="_blank" class="social-link linkedin" title="LinkedIn">
                                        <i class="fab fa-linkedin-in"></i>
                                    </a>
                                ` : ''}
                                
                                ${member.github ? `
                                    <a href="${member.github}" target="_blank" class="social-link github" title="GitHub">
                                        <i class="fab fa-github"></i>
                                    </a>
                                ` : ''}
                                
                                ${member.twitter ? `
                                    <a href="${member.twitter}" target="_blank" class="social-link twitter" title="Twitter">
                                        <i class="fab fa-twitter"></i>
                                    </a>
                                ` : ''}
                                
                                <a href="mailto:${member.email}" class="social-link email" title="Email">
                                    <i class="fas fa-envelope"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    $('body').append(modalHtml);
}

function closeTeamModal() {
    $('#teamModal').remove();
}

// Add click event to team cards
$(document).on('click', '.team-card', function (e) {
    // Don't trigger if clicking on social links
    if ($(e.target).closest('.team-social').length ||
        $(e.target).closest('a').length ||
        $(e.target).is('a')) {
        return;
    }

    const memberId = parseInt($(this).data('id'));
    showTeamMember(memberId);
});

// Initialize on document ready
$(document).ready(function () {
    // Initialize teams section
    initTeamsSection();

    // Add smooth scroll to teams section
    $('a[href="#teams"]').on('click', function (e) {
        if (this.hash !== "") {
            e.preventDefault();
            $('html, body').animate({
                scrollTop: $(this.hash).offset().top - 80
            }, 800);
        }
    });
});
