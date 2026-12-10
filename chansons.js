// Liste centralisée de vos chansons générées par IA
// Placez vos fichiers MP3 dans un dossier "audio/" (ex: audio/hymne-mariage.mp3)
const chansonsData = [
    {
        id: 1,
        titre: "Defense Matumaini UTC-Uvira 2025-2026",
        categorie: "Cérémonie",
        duree: "07:15",
        description: "Chanson de celebration pour la defense.",
        fichier: "Audio/matu.mp3"
    },
    {
        id: 2,
        titre: "Joyeux Anniversaire Spécial a Mira",
        categorie: "Anniversaire",
        duree: "02:50",
        description: "Mélodie entraînante pour célébrer un anniversaire en famille ou entre amis.",
        fichier: "Audio/Anniversaire Mireille .mp3"
    },
    {
        id: 3,
        titre: "Célébration & Campagne Exetat 2026",
        categorie: "Cérémonie",
        duree: "03:45",
        description: "Hymne de campagne pour les diplômes en RDC et Uvira.",
        fichier: "Audio/UTC 2026 finalistes.mp3"
    },
    {
        id: 4,
        titre: "Ambiance de Fête de nouvel an Famille Munga",
        categorie: "Cérémonie",
        duree: "05:40",
        description: "Rythme chaleureux conçu pour les réjouissances et rencontres festives.",
        fichier: "Audio/NGOMBO FAMILY 2.mp3"
    },
    {
        id: 5,
        titre: "Condoleance a la famille Munga",
        categorie: "Cérémonie",
        duree: "04:33",
        description: "Rythme de douleurs .",
        fichier: "Audio/BYE Mama JEANNE (2).m4a"
    },
    {
        id: 6,
        titre: "Happy Birthday Salima Tulinabitu",
        categorie: "Anniversaire",
        duree: "04:33",
        description: "Rythme chaleureux .",
        fichier: "Audio/Titre _ “Happy Birthday, Salima”__-1.mp3"
    },
    {
        id: 7,
        titre: "Condoleance a la famille Mateso",
        categorie: "Cérémonie",
        duree: "04:46",
        description: "Rythme de douleurs .",
        fichier: "Audio/🎵 “Kifo cha MATESO CHISHUGI (Ye Oyo Style)”_.mp3"
    },
    {
        id: 8,
        titre: "Happy Birthday Ir Ngombo M. M.",
        categorie: "Anniversaire",
        duree: "03:26",
        description: "Rythme chaleureux et de graces .",
        fichier: "Audio/Grâce me poursuit by Ngombo Mibaraka  (1).mp3"
    },
    {
        id: 9,
        titre: "Ma partenaire de confiance",
        categorie: "Cérémonie",
        duree: "03:02",
        description: "Rythme de l'amour pour la partenaire.",
        fichier: "Audio/Daniella tu es choisi  (1).mp3"
    },
    {
        id: 10,
        titre: "Happy Birthday a ma chere Comptable de l'UTC Esperance Penda.",
        categorie: "Anniversaire",
        duree: "03:26",
        description: "Rythme chaleureux et de graces .",
        fichier: "Audio/🎵 Titre _ “Espérance Penda, Ye Oyo”_.mp3"
    },
    {
        id: 11,
        titre: "Heureux mariage",
        categorie: "Mariage",
        duree: "03:26",
        description: "Rythme de graces.",
        fichier: "Audio/🎶 Chanson Mariage SIFA (1).mp3"
    },
    {
        id: 12,
        titre: "Heureux mariage mon cher President Jeunesse en Christ",
        categorie: "Mariage",
        duree: "02:15",
        description: "Rythme de graces.",
        fichier: "Audio/🎵 MUNGU AWABARIKI SEFA & Grâce.mp3"
    },
    {
        id: 13,
        titre: "Bonne Chance Finaliste",
        categorie: "Cérémonie",
        duree: "03:34",
        description: "Rythme flow des joies et des celebrations",
        fichier: "Audio/🎶 Titre _ Bonne Chance Finalistes (UTC Flow) 🎶.mp3"
    },
    {
        id: 14,
        titre: "Bolingo ya libota Magayane",
        categorie: "Fêtes",
        duree: "07:27",
        description: "Chanson dedie a la famille Magayane. Ambiance de Rumba congolaise moderne, romatique et festivale.",
        fichier: "Audio/Bolingo ya libota Magayane.mp3"
    },
    {
        id: 15,
        titre: "Bolingo ya libota Magayane_family",
        categorie: "Fêtes",
        duree: "06:41",
        description: "Chanson dedie a la famille Magayane. Ambiance de Rumba congolaise moderne, romatique et festivale.",
        fichier: "Audio/Magayane_family.mp3"
    }
  
];

document.addEventListener("DOMContentLoaded", () => {
    const songsList = document.getElementById("songs-list");
    const filterButtons = document.querySelectorAll(".song-filter-btn");
    let currentlyPlayingAudio = null;
    let currentlyPlayingBtn = null;

    function renderSongs(filter = "all") {
        songsList.innerHTML = "";
        const filtered = filter === "all"
            ? chansonsData
            : chansonsData.filter(song => song.categorie === filter);

        if (filtered.length === 0) {
            songsList.innerHTML = `<p class="text-center text-slate-400 py-8">Aucune chanson dans cette catégorie pour le moment.</p>`;
            return;
        }

        filtered.forEach(song => {
            const card = document.createElement("div");
            card.className = "bg-[#1C2541] border border-slate-800 hover:border-blue-500/40 rounded-2xl p-5 transition flex flex-col md:flex-row md:items-center justify-between gap-4";

            card.innerHTML = `
                <div class="flex items-start gap-4">
                    <div class="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center flex-shrink-0 text-blue-400">
                        <i data-lucide="music" class="w-6 h-6"></i>
                    </div>
                    <div>
                        <div class="flex flex-wrap items-center gap-2">
                            <h3 class="text-lg font-bold text-white">${song.titre}</h3>
                            <span class="px-2.5 py-0.5 text-xs rounded-full bg-slate-800 text-blue-400 border border-slate-700">${song.categorie}</span>
                            <span class="text-xs text-slate-400"><i data-lucide="clock" class="w-3 h-3 inline mr-1"></i>${song.duree}</span>
                        </div>
                        <p class="text-sm text-slate-400 mt-1">${song.description}</p>
                        <audio id="audio-${song.id}" src="${song.fichier}" preload="none" class="hidden"></audio>
                    </div>
                </div>

                <div class="flex items-center gap-3 flex-shrink-0">
                    <button data-id="${song.id}" class="play-btn inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition">
                        <i data-lucide="play" class="w-4 h-4"></i>
                        <span>Lire la chanson</span>
                    </button>
                    <a href="${song.fichier}" download="${song.titre}.mp3" class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-sm font-medium transition">
                        <i data-lucide="download" class="w-4 h-4"></i>
                        <span>Télécharger</span>
                    </a>
                </div>
            `;
            songsList.appendChild(card);
        });

        lucide.createIcons();
        attachAudioEvents();
    }

    function attachAudioEvents() {
        document.querySelectorAll(".play-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const id = btn.getAttribute("data-id");
                const audio = document.getElementById(`audio-${id}`);

                // Si une autre chanson joue déjà, on l'arrête proprement
                if (currentlyPlayingAudio && currentlyPlayingAudio !== audio) {
                    currentlyPlayingAudio.pause();
                    currentlyPlayingAudio.currentTime = 0;
                    if (currentlyPlayingBtn) {
                        currentlyPlayingBtn.innerHTML = `<i data-lucide="play" class="w-4 h-4"></i><span>Lire la chanson</span>`;
                        currentlyPlayingBtn.classList.replace("bg-emerald-600", "bg-blue-600");
                    }
                }

                if (audio.paused) {
                    audio.play().then(() => {
                        btn.innerHTML = `<i data-lucide="pause" class="w-4 h-4"></i><span>Pause</span>`;
                        btn.classList.replace("bg-blue-600", "bg-emerald-600");
                        currentlyPlayingAudio = audio;
                        currentlyPlayingBtn = btn;
                        lucide.createIcons();
                    }).catch(() => {
                        alert("Fichier audio introuvable. Vérifiez que le fichier MP3 est bien placé dans le dossier 'audio/'.");
                    });
                } else {
                    audio.pause();
                    btn.innerHTML = `<i data-lucide="play" class="w-4 h-4"></i><span>Lire la chanson</span>`;
                    btn.classList.replace("bg-emerald-600", "bg-blue-600");
                    lucide.createIcons();
                }

                audio.onended = () => {
                    btn.innerHTML = `<i data-lucide="play" class="w-4 h-4"></i><span>Lire la chanson</span>`;
                    btn.classList.replace("bg-emerald-600", "bg-blue-600");
                    lucide.createIcons();
                };
            });
        });
    }

    // Gestion des filtres
    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => {
                b.classList.remove("bg-blue-600", "text-white");
                b.classList.add("bg-[#1C2541]", "text-slate-300");
            });
            btn.classList.remove("bg-[#1C2541]", "text-slate-300");
            btn.classList.add("bg-blue-600", "text-white");
            renderSongs(btn.getAttribute("data-cat"));
        });
    });

    renderSongs();
});