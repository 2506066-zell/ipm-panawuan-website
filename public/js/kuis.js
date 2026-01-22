document.addEventListener('DOMContentLoaded', () => {
    const kuisContainer = document.getElementById('kuis-container');

    const dummyKuis = {
        id: 1,
        title: 'Pengetahuan Dasar IPM',
        soal: [
            {
                pertanyaan: 'Kapan IPM didirikan?',
                opsi: ['18 Juli 1961', '18 November 1912', '28 Oktober 1928', '17 Agustus 1945'],
                jawaban: '18 Juli 1961'
            },
            {
                pertanyaan: 'Apa semboyan IPM?',
                opsi: ['Fastabiqul Khairat', 'Nuun, Walqolami Wamaa Yasthuruun', 'Amar Ma\'ruf Nahi Munkar', 'Berilmu, Berakhlak, Berprestasi'],
                jawaban: 'Nuun, Walqolami Wamaa Yasthuruun'
            },
            {
                pertanyaan: 'Siapakah pendiri Muhammadiyah?',
                opsi: ['K.H. Ahmad Dahlan', 'K.H. Hasyim Asy\'ari', 'Soekarno', 'Mohammad Hatta'],
                jawaban: 'K.H. Ahmad Dahlan'
            }
        ]
    };

    function renderKuis(kuis) {
        let currentSoalIndex = 0;
        let skor = 0;

        function renderSoal(index) {
            const soal = kuis.soal[index];
            kuisContainer.innerHTML = `
                <div class="kuis-box">
                    <h2>${kuis.title}</h2>
                    <p class="soal-pertanyaan">${index + 1}. ${soal.pertanyaan}</p>
                    <form id="kuis-form">
                        <div class="opsi-container">
                            ${soal.opsi.map(opt => `
                                <label class="opsi-label">
                                    <input type="radio" name="jawaban" value="${opt}" required>
                                    <span>${opt}</span>
                                </label>
                            `).join('')}
                        </div>
                        <button type="submit" class="btn">Submit Jawaban</button>
                    </form>
                </div>
            `;

            document.getElementById('kuis-form').addEventListener('submit', (e) => {
                e.preventDefault();
                const jawabanTerpilih = new FormData(e.target).get('jawaban');
                if (jawabanTerpilih === soal.jawaban) {
                    skor++;
                }
                
                currentSoalIndex++;
                if (currentSoalIndex < kuis.soal.length) {
                    renderSoal(currentSoalIndex);
                } else {
                    renderHasil();
                }
            });
        }

        function renderHasil() {
            const totalSoal = kuis.soal.length;
            const persentase = (skor / totalSoal) * 100;
            kuisContainer.innerHTML = `
                <div class="kuis-box hasil-box">
                    <h2>Hasil Kuis: ${kuis.title}</h2>
                    <p>Anda berhasil menjawab ${skor} dari ${totalSoal} soal dengan benar.</p>
                    <p class="skor-akhir">Skor Anda: ${persentase.toFixed(0)}</p>
                    <a href="/kuis.html" class="btn">Coba Kuis Lain</a>
                </div>
            `;
        }

        renderSoal(currentSoalIndex);
    }

    // Untuk sekarang, langsung render kuis pertama
    renderKuis(dummyKuis);
});