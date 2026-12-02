export async function getJsonData() {
    // We added BU Transloc api link
    const url = 'https://bu.transloc.com/Services/JSONPRelay.svc/GetMapVehiclePoints';

    try {
        const response = await fetch(url);

        // We check if the request succeeded (status 200-299)
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

    const data = await response.json();
    
    // We then output and export the organized Javascript data
    return (data);
    }
    
    catch (error) {
        console.error('Failed to fetch JSON:', error);
        return [];
    }
}
