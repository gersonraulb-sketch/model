const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const openmodalbtn = document.querySelector('.btn-open');
const closemodalbtn = document.querySelector('.btn-close');

const openmodal = function(){
    modal.classList.remove('hidden');
    overlay.classList.remove('hidden');
}

openmodalbtn.addEventListener('click', openmodal);

const closemodal = function(){
    modal.classList.add('hidden');
    overlay.classList.add('hidden');
};

closemodalbtn.addEventListener('click', closemodal);


overlay.addEventListener('click', closemodal);

document.addEventListener('keydown', function(e){
    if (e.key === 'Escape' && !modal.classList.contains('hidden')){
        closemodal();
    }
})