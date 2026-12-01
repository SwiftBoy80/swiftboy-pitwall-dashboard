async function loadRaceControl(sessionKey) {

    const feed =
        document.getElementById(
            "race-control-feed"
        );

    try {

        const messages =
            await fetchOpenF1(
                `/race_control?session_key=${sessionKey}`
            );

        feed.innerHTML = "";

        messages
            .slice(-25)
            .reverse()

            .forEach(message => {

                const div =
                    document.createElement(
                        "div"
                    );

                div.classList.add(
                    "race-message"
                );

                const time =
                    new Date(
                        message.date
                    ).toLocaleTimeString(
                        "nl-NL"
                    );

                div.innerHTML = `
                    <strong>${time}</strong><br>
                    ${message.message}
                `;

                feed.appendChild(div);
            });

    } catch (error) {

        console.error(
            "Race Control fout",
            error
        );
    }
}
