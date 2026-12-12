console.log('from external events file.');

function makeYellow() {
    document.body.style.backgroundColor = 'yellow';
};

function makeBrown() {
    document.body.style.backgroundColor = 'brown';
};

const btnMakeBlue = document.getElementById('btn-make-blue');
btnMakeBlue.onclick = function makrBlue () {
    document.body.style.backgroundColor = 'blue';
}

const btnMakePurple = document.getElementById('btn-make-purple');
function makePurple () {
    document.body.style.backgroundColor = 'purple';
};
btnMakePurple.onclick = makePurple;
