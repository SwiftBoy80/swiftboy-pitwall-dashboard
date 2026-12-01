const OPENF1_BASE = "https://api.openf1.org/v1";

async function fetchOpenF1(endpoint) {

    try {

        const response = await fetch(
            `${OPENF1_BASE}${endpoint}`
        );

        if (!response.ok) {
            throw new Error(
                `HTTP ${response.status}`
            );
        }

        return await response.json();

    } catch (error) {

        console.error(
            `OpenF1 fout (${endpoint})`,
            error
        );

        return [];
    }
}
