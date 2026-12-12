const btnGreen = document.getElementById('btn-make-green');
btnGreen.addEventListener('click', function makeGreen() {
    document.body.style.backgroundColor = 'green';
});

document.getElementById('btn-make-goldenrod')
    .addEventListener('click', function () {
        document.body.style.backgroundColor = 'goldenrod';
    });