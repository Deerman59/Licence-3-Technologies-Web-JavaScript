function convertir() {
    const euroInput = document.getElementById('euro');
    const usdInput = document.getElementById('usd');
    const audInput = document.getElementById('aud');

    const euro = parseFloat(euroInput.value);
    const usd = parseFloat(usdInput.value);
    const aud = parseFloat(audInput.value);

    // Taux de conversion approximatifs
    const EUR_TO_USD = 1.18;
    const EUR_TO_AUD = 1.77;

    const USD_TO_EUR = 0.85;
    const USD_TO_AUD = 1.50;
    
    const AUD_TO_EUR = 0.56;
    const AUD_TO_USD = 0.67;


    // Si l'utilisateur a rempli la case Euro
    if (!isNaN(euro)) {
        usdInput.value = (euro * EUR_TO_USD).toFixed(2);
        audInput.value = (euro * EUR_TO_AUD).toFixed(2);
    }
    // Si l'utilisateur a rempli la case Dollar
    else if (!isNaN(usd)) {
        euroInput.value = (usd * USD_TO_EUR).toFixed(2);
        audInput.value = (usd * USD_TO_AUD).toFixed(2);
    }
    // Si l'utilisateur a rempli la case Dollar australien
    else if (!isNaN(aud)) {
        usdInput.value = (aud * AUD_TO_USD).toFixed(2);
        euroInput.value = (aud * AUD_TO_EUR).toFixed(2);
    }
    else {
        alert("Veuillez entrer un montant dans une des cases !");
    }
}