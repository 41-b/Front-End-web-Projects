function setClcock(){
    const now = new Date()
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    const secondDeg = ((seconds/60)*360) + 90;
    const minuteDeg = ((minutes/60)*360) + 90;
    const hourDeg = ((hours/12)*360) + 90;

    document.getElementById('second').style.transform = `rotate(${secondDeg}deg)`;
    document.getElementById('minute').style.transform = `rotate(${minuteDeg}deg)`;
    document.getElementById('hour').style.transform = `rotate(${hourDeg}deg)`;
}

setInterval(setClcock, 1000);
setClcock();