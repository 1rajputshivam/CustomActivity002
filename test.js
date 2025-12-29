function runTest() {
    const subscriberKey = "TEST_123";
    const countryName = "Slovakia";

    const result = evaluateDaytimeWindow(
        subscriberKey,
        countryName
    );

    document.getElementById("output").innerText =
        JSON.stringify(result, null, 4);
}
