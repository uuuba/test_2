"use strict"

// // const userName = "Vasya Pumpkin"

// // localStorage.setItem("userName",userName)
// // const userName = localStorage.getItem('userName')
// // console.log(userName);

// const user = {
//     userName:'ivan',
//     age:22,
//     adress:{
//         city:'lviv',
//         contry:'Ukraine'
//     }
// } 

// // localStorage.setItem('ourUser',JSON.stringify(user))

// const formBtn = document.querySelector('#formBtn')
// const userNme = document.querySelector('#userName')
// const userEmail = document.querySelector('#userEmail')

// userName.addEventListener('input',()=>{
//     localStorage.setItem('userName',userNme.value)
// })
// userEmail.addEventListener('input',()=>{
//     localStorage.setItem('userEmail',userEmail.value)
// })

// form  
const bar = document.querySelector('.bottomBar');
const okBtn = document.querySelector('.accept');
const cancelBtn = document.querySelector('.decline');
const themeSwtcher = document.querySelector('#theme-switcher');

const checkboxes = document.querySelectorAll('.field input');


const savedTheme = localStorage.getItem('theme');

if(savedTheme === 'dark'){
    document.body.classList.add('dark');
    themeSwtcher.checked = true;
}

themeSwtcher.addEventListener('change',()=>{

    if(themeSwtcher.checked){
        document.body.classList.add('dark');
        localStorage.setItem('theme','dark');
    }

    else{
        document.body.classList.remove('dark');
        localStorage.setItem('theme','light');
    }

});


if(sessionStorage.getItem('policyChoice')){
    bar.style.display='none';
}

okBtn.addEventListener('click',()=>{
    localStorage.setItem('policyChoice','accepted');
    bar.style.display='none';
});

cancelBtn.addEventListener('click',()=>{
    localStorage.setItem('policyChoice','declined');
    bar.style.display='none';
});


checkboxes.forEach((box, i) => {

    box.checked = localStorage.getItem('c' + i) === 'true';

    box.addEventListener('change', () => {
        localStorage.setItem('c' + i, box.checked);
    });

});


function setCookie(name,value,minutes){

    let expires =
        new Date(
            Date.now() + minutes*60000
        ).toUTCString();

    document.cookie =
      `${name}=${value}; expires=${expires}; path=/`;

}

function getCookie(name){

    return document.cookie
        .split('; ')
        .find(row=>row.startsWith(name+'='))
        ?.split('=')[1];

}


if(!getCookie('reloadTimer')){

    setCookie(
        'reloadTimer',
        'active',
        1
    );

    setTimeout(()=>{

        location.reload();

    },10000);

}