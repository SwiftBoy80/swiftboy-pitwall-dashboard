async function loadTiming(sessionKey) {

    const body =
        document.getElementById(
            "timing-body"
        );

    try {

        const positions =
            await fetchOpenF1(
                `/position?session_key=${sessionKey}`
            );

if (!positions.length) {

    body.innerHTML = `
        <tr>
            <td colspan="4">
                No timing data available
            </td>
        </tr>
    `;

    return;
}

        body.innerHTML = "";

        const latestPositions = {};

        positions.forEach(position => {

            latestPositions[
                position.driver_number
            ] = position;

        });

        Object.values(latestPositions)

            .sort(
                (a, b) =>
                a.position - b.position
            )

            .forEach(position => {

                const driver =
                    driversMap[
                        position.driver_number
                    ];

                if (!driver) {
                    return;
                }

                const row =
                    document.createElement("tr");

                row.innerHTML = `
                    <td>${position.position}</td>
                    <td>${driver.driver_number}</td>
                    <td>${driver.acronym}</td>
                    <td style="color:#${driver.team_colour}">
                        ${driver.team_name}
                    </td>
                `;

                body.appendChild(row);
            });

    } catch (error) {

        console.error(
            "Timing fout",
            error
        );
    }
}
