const btn = document.getElementById('Btn');
const img = document.getElementById('img');
const store = 'imageVisibility';

function loadState() {
    const temp = sessionStorage.getItem(store);
    if (temp === 'hidden') {
        img.hidden = true;
        btn.textContent = 'Show Image';
    } else {
        img.hidden = false;
        btn.textContent = 'Hide Image';
    }
}

btn.addEventListener('click', () => {
    img.hidden = !img.hidden;
    
    if (img.hidden) {
        sessionStorage.setItem(store, 'hidden');
        btn.textContent = 'Show Image';
    } else {
        sessionStorage.setItem(store, 'visible');
        btn.textContent = 'Hide Image';
    }
});

loadState();