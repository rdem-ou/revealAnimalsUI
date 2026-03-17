function revealCat(){
    const image = document.getElementById('cat');
    const btn = document.getElementById('reveal-cat');
    image.classList.remove('hidden');
    btn.disabled = true;
    btn.classList.add('toggled'); 
}

function hideCat(){
    const image = document.getElementById('cat');
    const btn = document.getElementById('reveal-cat');
    image.classList.add('hidden');
    btn.disabled = false;
    btn.classList.remove('toggled');
}

function revealDog(){
    const image = document.getElementById('dog');
    const btn = document.getElementById('reveal-dog');
    image.classList.remove('hidden'); 
    btn.disabled = true;
    btn.classList.add('toggled');
}

function hideDog(){
    const image = document.getElementById('dog');
    image.classList.add('hidden');
    const btn = document.getElementById('reveal-dog');
    btn.disabled = false;
    btn.classList.remove('toggled');
}

function revealCow(){
    const image = document.getElementById('cow');
    const btn = document.getElementById('reveal-cow');
    image.classList.remove('hidden');
    btn.disabled = true;
    btn.classList.add('toggled');
}

function hideCow(){
    const image = document.getElementById('cow');
    image.classList.add('hidden');
    const btn = document.getElementById('reveal-cow');
    btn.disabled = false;
    btn.classList.remove('toggled');
}

function hideAll(){
    hideCat();
    hideDog();
    hideCow();
}

function increaseCounter(){
    const zooAmt = document.getElementById('amount');
    zooAmt.textContent = ++zooAmt.textContent;
}