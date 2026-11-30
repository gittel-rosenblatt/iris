const trigger = document.querySelector('#profileTrigger');
const menu = document.querySelector('#dropdownMenu');

trigger.addEventListener('click', (event) => {
    event.stopPropagation(); 
    menu.classList.toggle('show');
});

document.addEventListener('click', (event) => {
    if (!trigger.contains(event.target) && !menu.contains(event.target)) {
        menu.classList.remove('show');
    }
}); 

const closeBannerBtn = document.querySelector('#bannerClose');
const autofillBanner = document.querySelector('.explanation-banner');

closeBannerBtn?.addEventListener('click', () => {
    autofillBanner.classList.add('close');
});

document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.question-card');
    const jumpSelect = document.getElementById('question-jump-select');
    const progress = document.getElementById('progressFill');
    const progressPercent = document.getElementById('progressPercent'); 
    const next = document.getElementById('nextQuestion'); 
    const final = document.getElementById('finalQuestion'); 

    const urlParams = new URLSearchParams(window.location.search);
    const questionParam = urlParams.get('question');
    let currentIndex = questionParam ? parseInt(questionParam, 10) : 0;

    function showCard(index) {
        cards.forEach(card => card.classList.remove('active'));
        
        if (cards[index]) {
            cards[index].classList.add('active');
            
            currentIndex = index;

            const percentage = (currentIndex + 1) / cards.length * 100;
            progress.style.width = `${percentage}%`;
            progressPercent.textContent = `${Math.round(percentage)}%`;
        }

        if (currentIndex == cards.length - 1) {
            next.classList.add('submit');
            final.classList.add('submit');
        } else {
            next.classList.remove("submit")
            final.classList.remove("submit")
        }

        if (jumpSelect) jumpSelect.value = currentIndex;
    }

    showCard(currentIndex);

    document.querySelectorAll('.next-btn').forEach(button => {
        button.addEventListener('click', () => {
            if (currentIndex < cards.length - 1) {
                currentIndex++;
                showCard(currentIndex);
            } 
        });
    });

    document.querySelectorAll('.prev-btn').forEach(button => {
        button.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
                showCard(currentIndex);
            }
        });
    });

    if (jumpSelect) {
        jumpSelect.addEventListener('change', (e) => {
            const selectedIndex = parseInt(e.target.value, 10);
            showCard(selectedIndex);
        });
    }
});

const statusEl = document.getElementById("status");
const docId = Number(statusEl?.dataset.docId);

function setStatus(text, state = "") {
    if (!statusEl) return;
    statusEl.textContent = text;

    const normalized = (state || text).toLowerCase();

    if (normalized.includes("error")) {
        statusEl.style.color = "#a62260"; 
    } else if (normalized.includes("saved")) {
        statusEl.style.color = "#0F5132"; 
    } else if (normalized.includes("unsaved")) {
        statusEl.style.color = "#371961"; 
    } else {
        statusEl.style.color = "#8b4007"; 
    }
}

const pendingDraft = {};
let saveTimer = null;

let editVersion = 0;

function queueAutosave(fieldId, value) {
    pendingDraft[fieldId] = value;
    statusEl.textContent = "Unsaved";
    editVersion++;

    clearTimeout(saveTimer);
    saveTimer = setTimeout(flushAutosave, 3000);
}

async function saveFormDraft(payload) {
    setStatus("Saving...");
    const sentVersion = editVersion;

    try {
        const response = await fetch("/api/autosave", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        if (editVersion === sentVersion) {
            setStatus("Saved");
        }
    } catch (err) {
        console.error("Autosave failed:", err);
        if (editVersion === sentVersion) {
            setStatus("Error saving");
        }
    }
}

function flushAutosave() {
    clearTimeout(saveTimer);

    if (Object.keys(pendingDraft).length === 0) return;
    const batch = { ...pendingDraft };

    for (const key of Object.keys(batch)) {
        delete pendingDraft[key];
    }

    saveFormDraft({
        id: docId,
        data_json: batch,
    });
}

const form = document.querySelector("form");

if (form) {
    form.addEventListener("focusout", (e) => {
        if (e.target.id && e.target.id.startsWith("answer-")) {
            flushAutosave();
        }
    });
    form.addEventListener("change", (e) => {
        if (
            e.target.id &&
            e.target.id.startsWith("answer-") &&
            e.target.type === "checkbox"
        ) {
            queueAutosave(e.target.id, e.target.checked);
        }
    });
    form.addEventListener("input", (e) => {
        if (e.target.id && e.target.id.startsWith("answer-")) {
            queueAutosave(e.target.id, e.target.value)
        }
    });
}

const saveBtn = document.getElementById("save-btn");
if (saveBtn) {
    saveBtn.addEventListener("click", () => {
        flushAutosave();
    });
}