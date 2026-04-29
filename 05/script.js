document.querySelectorAll(".card-custom").forEach(card => {

    let status = card.querySelector(".status")
    let button = card.querySelector(".btn-control")

    button.addEventListener("click", function () {

        if (status.textContent === "On") {
            
            status.textContent = "Off"
            status.classList.remove("badge-on")
            status.classList.add("badge-off")
            button.textContent = "Увімкнути"

        } else {
            status.textContent = "On"
            status.classList.remove("badge-off")
            status.classList.add("badge-on")
            button.textContent = "Вимкнути"

        }

    })

})

const cameraCheck = document.querySelector("#cameraCheck")
const cameraItem = document.querySelector("#cameraItem")

cameraCheck.addEventListener("change", function () {
    if (cameraCheck.checked) {
        cameraItem.classList.remove("list-group-item-danger")
        cameraItem.classList.add("list-group-item-success")
    } else {
        cameraItem.classList.remove("list-group-item-success")
        cameraItem.classList.add("list-group-item-danger")
    }
})  

// const longest = ['js','react','javascript','pyton','c#']
// .reduce((a,b)=>b.length>a.length?b:a);

// const fruits  = ['banana','orange','cucumber','banana','pumplin','cucumber']
// .reduce((acc, f) => (acc[f] = (acc[f] || 0) + 1, acc), {});
// //підрахувати кількість вхождкнь кожного фрукта 
// //{banana:2,orange:1...}

