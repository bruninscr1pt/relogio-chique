
function relogio() {
    tempo = new Date();
    hours = tempo.getHours();
    minutes = tempo.getMinutes();
    seconds = tempo.getSeconds();

    if (hours < 10) 
        hours = "0" + hours;
    
    if (minutes < 10) 
        minutes = "0" + minutes;
    
    if (seconds < 10) 
        seconds = "0" + seconds;

    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;

    let diaSemana = tempo.getDay();

    let dias = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];

    let dia = dias[diaSemana];

    let diaMes = tempo.getDate();

    let meses = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];

    let mes = meses[tempo.getMonth()];

    let dataCompleta = dia + ", " + diaMes + " de " + mes;

        document.getElementById("data").innerText = dataCompleta;
   
    }

setInterval(relogio, 1000);

