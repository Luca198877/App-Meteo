
function FormattaData(datetime) {
    console.log("Valore ricevuto:", datetime, "Tipo:", typeof datetime);
    
    if (typeof datetime !== 'string') {
        console.log("Non è una stringa!");
        return 'Data non valida';
    }

    // Caso "aaaa-mm-gg:hh"
    if (datetime.includes(':') && datetime.indexOf('-') === 4) {
        const [dateStr, hourStr] = datetime.split(':');
        const [year, month, day] = dateStr.split('-');
        const fixedStr = `${year}-${month}-${day}T${hourStr}:00`;
        const dataObj = new Date(fixedStr);
        if (isNaN(dataObj.getTime())) {
            return "Data non valida";
        }
        return dataObj.toLocaleDateString('it-IT') + ' ' + dataObj.toLocaleTimeString('it-IT', {hour: '2-digit', minute:'2-digit'});
    }

    // Caso orario semplice "HH:mm"
    if (/^\d{2}:\d{2}$/.test(datetime)) {
        console.log("Riconosciuto come orario HH:mm");
        return datetime;
    }

    // Caso data ISO
    const dataObj = new Date(datetime);
    if (!isNaN(dataObj.getTime())) {
        return dataObj.toLocaleDateString('it-IT') + ' ' + dataObj.toLocaleTimeString('it-IT', {hour: '2-digit', minute:'2-digit'});
    }

    console.log("Nessun caso riconosciuto");
    return "Data non valida";
}

export default FormattaData;


