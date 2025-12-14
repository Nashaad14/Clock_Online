const day = document.querySelector("#day")
const month = document.querySelector("#month")
const year = document.querySelector("#year")
const hour = document.querySelector("#hour")
const minute = document.querySelector("#minute")
const second = document.querySelector("#second")
const AmPm = document.querySelector("#AmPm")


const Bil = ["january", "february", "march", "april", "may", "june", "July", "August", "September", "October", "November", "December"]

const  clock = () => {
    let datetime = new Date()
    day.textContent = datetime.getDate()
    month.textContent = Bil[datetime.getMonth()] 
    year.textContent = datetime.getFullYear()

    // hour.textContent = datetime.getHours() +":"

    if(datetime.getHours() % 12 < 10){
        hour.textContent = `0${datetime.getHours() % 12}:`
    }
    else{
        hour.textContent = datetime.getHours() + ":"
    }
    // minute.textContent = datetime.getMinutes() 
    datetime.getMinutes() < 10 ? minute.textContent = `0${datetime.getMinutes()}:` 
    : minute.textContent = datetime.getMinutes() 

    // second.textContent = datetime.getSeconds() 
    datetime.getSeconds() < 10 ? second.textContent = `0${datetime.getSeconds()}`
     : second.textContent = datetime.getSeconds()

    AmPm.textContent = datetime.getHours() >= 12 ? "PM" : "AM"

}

setInterval(clock)
