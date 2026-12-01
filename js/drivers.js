let driversMap = {};

async function loadDrivers(sessionKey) {

    const drivers = await fetchOpenF1(
        `/drivers?session_key=${sessionKey}`
    );

    driversMap = {};

    drivers.forEach(driver => {

        driversMap[
            driver.driver_number
        ] = driver;

    });

    return driversMap;
}

