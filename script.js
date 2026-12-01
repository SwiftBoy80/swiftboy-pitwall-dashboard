/* ==========================================
   PETROLVIBES PIT WALL
   Dashboard V1
========================================== */

const OPENF1_BASE = "https://api.openf1.org/v1";

let currentSession = null;

/* ==========================================
   INITIALIZATION
========================================== */

document.addEventListener("DOMContentLoaded", async () => {
    startClock();
    await loadSessionData();

    setInterval(async () => {
        await loadSessionData();
    }, 60000);

    setInterval(updateCountdown, 1000);
});

/* ==========================================
   LIVE CLOCK
========================================== */

function startClock() {

    const clockElement = document.getElementById("local-clock");

    function updateClock() {

        const now = new Date();

        clockElement.textContent =
            now.toLocaleTimeString("nl-NL", {
                hour12: false
            });
    }

    updateClock();

    setInterval(updateClock, 1000);
}

/* ==========================================
   LOAD SESSION DATA
========================================== */

async function loadSessionData() {

    try {

        const response = await fetch(
            `${OPENF1_BASE}/sessions?year=2026`
        );

        if (!response.ok) {
            throw new Error(`HTTP Error ${response.status}`);
        }

        const sessions = await response.json();

        if (!sessions.length) {
            console.error("Geen sessies gevonden.");
            return;
        }

        // Pak meest recente sessie

        const latestSession =
            sessions[sessions.length - 1];

currentSession = latestSession;

renderSession(latestSession);

await loadDrivers(
    latestSession.session_key
);

await loadTiming(
    latestSession.session_key
);

await loadRaceControl(
    latestSession.session_key
);

    } catch (error) {

        console.error(
            "Fout bij ophalen sessiedata:",
            error
        );

        document.getElementById("event-name").textContent =
            "Error";

        document.getElementById("circuit-name").textContent =
            "Error";

        document.getElementById("country-name").textContent =
            "Error";

        document.getElementById("session-name").textContent =
            "Error";

        document.getElementById("countdown").textContent =
            "Unavailable";
    }
}

/* ==========================================
   RENDER SESSION
========================================== */

function renderSession(session) {

    const eventName =
        `${session.year} ${session.country_name}`;

    document.getElementById("event-name").textContent =
        eventName;

    document.getElementById("circuit-name").textContent =
        session.circuit_short_name || "Unknown";

    document.getElementById("country-name").textContent =
        session.country_name || "Unknown";

    document.getElementById("session-name").textContent =
        session.session_name || "Unknown";
}

/* ==========================================
   COUNTDOWN
========================================== */

function updateCountdown() {

    if (!currentSession) {
        return;
    }

    const countdownElement =
        document.getElementById("countdown");

    const now = new Date();

    const sessionStart =
        new Date(currentSession.date_start);

    const sessionEnd =
        new Date(currentSession.date_end);

    // SESSION NOT STARTED

    if (now < sessionStart) {

        const diff =
            sessionStart.getTime() -
            now.getTime();

        countdownElement.textContent =
            `START IN ${formatDuration(diff)}`;

        return;
    }

    // SESSION RUNNING

    if (now >= sessionStart &&
        now <= sessionEnd) {

        const diff =
            sessionEnd.getTime() -
            now.getTime();

        countdownElement.textContent =
            `REMAINING ${formatDuration(diff)}`;

        return;
    }

    // SESSION FINISHED

    countdownElement.textContent =
        "SESSION ENDED";
}

/* ==========================================
   FORMAT DURATION
========================================== */

function formatDuration(milliseconds) {

    const totalSeconds =
        Math.floor(milliseconds / 1000);

    const hours =
        Math.floor(totalSeconds / 3600);

    const minutes =
        Math.floor(
            (totalSeconds % 3600) / 60
        );

    const seconds =
        totalSeconds % 60;

    return [
        String(hours).padStart(2, "0"),
        String(minutes).padStart(2, "0"),
        String(seconds).padStart(2, "0")
    ].join(":");
}
