document.getElementById('update-btn')
    .addEventListener('click', function () {
        const title = document.getElementById('title');
        title.innerText = 'Title chnaged';
    });

document.getElementById('update-name-btn')
    .addEventListener('click', function () {
        const input = document.getElementById('input');
        document.getElementById('name').innerText = input.value;
    });