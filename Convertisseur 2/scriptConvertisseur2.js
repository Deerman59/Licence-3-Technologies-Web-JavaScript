
    const euroInput = document.getElementById('euro');
    const usdInput = document.getElementById('usd');
    const audInput = document.getElementById('aud');

    // Taux de conversion approximatifs
    const EUR_TO_USD = 1.18;
    const EUR_TO_AUD = 1.77;

    const USD_TO_EUR = 0.85;
    const USD_TO_AUD = 1.50;
    
    const AUD_TO_EUR = 0.56;
    const AUD_TO_USD = 0.67;


    // Si l'utilisateur a rempli la case Euro
    function convertirDepuisEuro(euro){
        usdInput.value = (euro * EUR_TO_USD).toFixed(2);
        audInput.value = (euro * EUR_TO_AUD).toFixed(2);
    }
    // Si l'utilisateur a rempli la case Dollar
    function convertirDepuisUSD(usd) {
        euroInput.value = (usd * USD_TO_EUR).toFixed(2);
        audInput.value = (usd * USD_TO_AUD).toFixed(2);
    }
    // Si l'utilisateur a rempli la case Dollar australien
    function convertirDepuisAUD(aud) {
        usdInput.value = (aud * AUD_TO_USD).toFixed(2);
        euroInput.value = (aud * AUD_TO_EUR).toFixed(2);
    }
    
    // Événements de saisie
    euroInput.addEventListener('input', () => {
        if (euroInput.value !== '') {
            convertirDepuisEuro(parseFloat(euroInput.value));
        } else {
            usdInput.value = '';
            audInput.value = '';
        }
    });

    usdInput.addEventListener('input', () => {
        if (usdInput.value !== '') {
            convertirDepuisUSD(parseFloat(usdInput.value));
        } else {
            euroInput.value = '';
            audInput.value = '';
        }
    });

    audInput.addEventListener('input', () => {
        if (audInput.value !== '') {
            convertirDepuisAUD(parseFloat(audInput.value));
        } else {
            euroInput.value = '';
            usdInput.value = '';
        }
    });

