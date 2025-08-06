
function toggle(){
    cir = document.getElementById('cir');
    body = document.getElementById('body');
    photo1 = document.getElementById('photo1');
    photo2 = document.getElementById('photo2');
    photo3 = document.getElementById('photo3');
    photo4 = document.getElementById('photo4');
    word = document.getElementById('word');
    word2 = document.getElementById('word2');

    if (cir.style.marginLeft === "98px"){
        cir.style.marginLeft = '0px';
        body.style.backgroundColor = 'white';
        photo1.style.visibility = 'visible';
        photo2.style.visibility = 'hidden';
        photo3.style.visibility = 'visible';
        photo4.style.visibility = 'hidden';
        word.style.visibility = 'visible';
        word2.style.visibility = 'hidden';
        word3.style.visibility = 'hidden';
    }else{
        cir.style.marginLeft = '98px';
        body.style.backgroundColor = 'black';
        photo1.style.visibility = 'hidden';
        photo2.style.visibility = 'visible';
        photo3.style.visibility = 'hidden';
        photo4.style.visibility = 'visible';
        word.style.visibility = 'hidden';
        word2.style.visibility = 'visible';
        word3.style.visibility = 'visible';
    }
    toggle2();
}




function toggle2(){
    icon1 = document.getElementById('icon1');

    if(icon1.classList.contains('fa-moon')){
        icon1.classList.add('fa-sun');
        icon1.classList.remove('fa-moon');
        icon1.classList.add('change');
    }else{
        icon1.classList.remove('fa-sun');
        icon1.classList.add('fa-moon');
        icon1.classList.add('change');
    }
}