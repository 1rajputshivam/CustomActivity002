// Custom Activity: Daytime Logic (Current Time Based)
// Luxon required

const { DateTime } = luxon;

function evaluateDaytimeWindow(subscriberKey, countryName) {

    // Country → IANA Timezone mapping
  
    const countryTimezones = {
    // Asia
    "India": "Asia/Kolkata",

    // Americas
    "USA": "America/New_York",

    // UK
    "UK": "Europe/London",

    // Europe (CET / CEST)
    "Austria": "Europe/Vienna",
    "Belgium": "Europe/Brussels",
    "Croatia": "Europe/Zagreb",
    "Czech Republic": "Europe/Prague",
    "Denmark": "Europe/Copenhagen",
    "France": "Europe/Paris",
    "Germany": "Europe/Berlin",
    "Hungary": "Europe/Budapest",
    "Italy": "Europe/Rome",
    "Luxembourg": "Europe/Luxembourg",
    "Netherlands": "Europe/Amsterdam",
    "Poland": "Europe/Warsaw",
    "Slovakia": "Europe/Bratislava",
    "Slovenia": "Europe/Ljubljana",
    "Spain": "Europe/Madrid",
    "Sweden": "Europe/Stockholm",
    "Switzerland": "Europe/Zurich",
    "Norway": "Europe/Oslo",
    "Serbia": "Europe/Belgrade",
    "Bosnia and Herzegovina": "Europe/Sarajevo",
    "North Macedonia": "Europe/Skopje",
    "Montenegro": "Europe/Podgorica",
    "Albania": "Europe/Tirane",
    "Liechtenstein": "Europe/Vaduz",
    "Monaco": "Europe/Monaco",
    "San Marino": "Europe/San_Marino",
    "Vatican City": "Europe/Vatican",

    // Eastern Europe (EET / EEST)
    "Bulgaria": "Europe/Sofia",
    "Romania": "Europe/Bucharest",
    "Greece": "Europe/Athens",
    "Finland": "Europe/Helsinki",
    "Estonia": "Europe/Tallinn",
    "Latvia": "Europe/Riga",
    "Lithuania": "Europe/Vilnius",
    "Ukraine": "Europe/Kyiv",
    "Moldova": "Europe/Chisinau",

    // Western Europe
    "Ireland": "Europe/Dublin",
    "Portugal": "Europe/Lisbon",
    "Iceland": "Atlantic/Reykjavik",

    // Transcontinental (Europe part)
    "Russia": "Europe/Moscow",
    "Turkey": "Europe/Istanbul",
    "Georgia": "Asia/Tbilisi",
    "Azerbaijan": "Asia/Baku",
    "Kazakhstan": "Asia/Almaty",

    // APAC
    "Australia": "Australia/Sydney"
};


    const startHour = 9;   // 9 AM
    const endHour = 18;    // 6 PM

    const targetTZ = countryTimezones[countryName];

    if (!targetTZ) {
        return {
            subscriberKey,
            allowSend: false,
            nextSendTime: null,
            message: "Unsupported country"
        };
    }

    // Step 1: Get CURRENT time in target timezone
    const nowLocal = DateTime.now().setZone(targetTZ);

    // Step 2: Check if within allowed window
    if (nowLocal.hour >= startHour && nowLocal.hour < endHour) {
        return {
            subscriberKey,
            allowSend: true,
            evaluatedAtLocal: nowLocal.toISO(),
            evaluatedAtLocalString: nowLocal.toFormat('yyyy-LL-dd HH:mm:ss ZZZZ')
        };
    }

    // Step 3: Calculate next eligible send time (local)
    let nextLocal;

    if (nowLocal.hour < startHour) {
        // Before 9 AM → same day 9 AM
        nextLocal = nowLocal.set({
            hour: startHour,
            minute: 0,
            second: 0,
            millisecond: 0
        });
    } else {
        // After 6 PM → next day 9 AM
        nextLocal = nowLocal.plus({ days: 1 }).set({
            hour: startHour,
            minute: 0,
            second: 0,
            millisecond: 0
        });
    }

    // Step 4: Convert to UTC (Journey Builder requires UTC)
    const nextSendUTC = nextLocal.toUTC().toISO();

    return {
        subscriberKey,
        allowSend: false,
        evaluatedAtLocal: nowLocal.toISO(),
        evaluatedAtLocalString: nowLocal.toFormat('yyyy-LL-dd HH:mm:ss ZZZZ'),
        nextSendTime: nextSendUTC,
        nextSendLocalString: nextLocal.toFormat('yyyy-LL-dd HH:mm:ss ZZZZ')
    };
}

// Expose function
window.evaluateDaytimeWindow = evaluateDaytimeWindow;
