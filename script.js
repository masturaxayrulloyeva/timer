let time = document.getElementById('time')
let sana = document.getElementById('sana')
// console.log(vaqt)

setInterval(() => {
    const vaqt = new Date()
    // console.log(vaqt)

    let soat = vaqt.getHours().toString().padStart(2,'0')
    let minut = vaqt.getMinutes().toString().padStart(2,'0')
    let soniya = vaqt.getSeconds().toString().padStart(2,'0')

    let haftaKuni = vaqt.getDay().toString().padStart(2,'0')
    let kun = vaqt.getDate().toString().padStart(2,'0')
    let oy = vaqt.getMonth()+1
    let yil = vaqt.getFullYear()
    let hafta = ''

    // console.log(haftaKuni);

    if(haftaKuni === '1'){
        hafta = 'Dush,'
    }
    else if(haftaKuni === '2'){
        hafta = 'Se,'
    }
    else if(haftaKuni === '3'){
        hafta = 'Chor,'
    }
    else if(haftaKuni === '4'){
        hafta = 'Pay,'
    }
    else if(haftaKuni === '5'){
        hafta = 'Juma,'
    }
    else if(haftaKuni === '6'){
        hafta = 'Shan,'
    }
    else if(haftaKuni === '7'){
        hafta = 'Yak,'
    }
    // console.log(hafta);
    
    time.innerText = `${soat}:${minut}:${soniya}`
    sana.innerText = `haftaning ${haftaKuni}-kuni -- ${kun}.${oy.toString().padStart(2,'0')}.${yil}`
    
}, 1000);