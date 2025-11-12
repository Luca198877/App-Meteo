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
        const weekday = dataObj.toLocaleDateString('it-IT', { weekday: 'long' });
        const dateOnly = dataObj.toLocaleDateString('it-IT');
        return `${weekday.charAt(0).toUpperCase() + weekday.slice(1)} ${dateOnly}`;
    }

    // Caso orario semplice "HH:mm" — non è possibile ricavare il giorno senza la data
    if (/^\d{2}:\d{2}$/.test(datetime)) {
        return 'Giorno non disponibile';
    }

    // Caso data ISO o altro formato con data
    const dataObj = new Date(datetime);
    if (!isNaN(dataObj.getTime())) {
        const weekday = dataObj.toLocaleDateString('it-IT', { weekday: 'long' });
        const dateOnly = dataObj.toLocaleDateString('it-IT');
        return `${weekday.charAt(0).toUpperCase() + weekday.slice(1)} ${dateOnly}`;
    }

    console.log("Nessun caso riconosciuto");
    return "Data non valida";
}

export default FormattaData;