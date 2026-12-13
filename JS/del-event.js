document.getElementById('enter')
    .addEventListener('mouseenter', function () {
        console.log('mouse enetered.');
    });

document.getElementById('move')
    .addEventListener('mousemove', function () {
        console.log('mouse moved.');
    });

document.getElementById('out')
    .addEventListener('mouseout', function () {
        console.log('mouse outed.');
    });

document.getElementById('input')
    .addEventListener('focus', function () {
        console.log('user about to write.')
    });

document.getElementById('input')
    .addEventListener('blur', function () {
        console.log('user done with write.')
    });

document.getElementById('input-down')
    .addEventListener('keydown', function (event) {
        console.log('typing', event.target.value)
    });

document.getElementById('input-up')
    .addEventListener('keyup', function (event) {
        console.log('typing', event.target.value)
    });

document.getElementById('input-delete')
    .addEventListener('keyup', function (event) {
        const text = event.target.value;

        if (text === 'delete') {
            const btnDlt = document.getElementById('btn-delete')
            btnDlt.removeAttribute('disabled');

            btnDlt.addEventListener('click', function () {
                const text = document.getElementById('text');
                text.innerText = 'Repo deleted!'
                console.log(text.innerText)
            });
        } else {
            console.log('something else.');
            document.getElementById('btn-delete').setAttribute('disabled', true);
        };
    });


    