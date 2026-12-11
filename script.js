// console.log('I am from outer!');

const main = document.getElementById('main');
main.innerText = 'I AM MAIN FOREVER.';

main.style.letterSpacing = '10px'
main.style.backgroundColor = 'lightgreen';

console.log(main.style.backgroundColor);

main.classList.add('brown');
main.classList.add('weight');
main.classList.add('small');

console.log(main.classList);

const h1 = document.getElementById('heading');
console.log(h1.getAttribute('id'));

const span = document.getElementsByClassName('web')[0];
console.log(span.getAttribute('class'));

h1.setAttribute('title', 'this is heading part.');

const mainSpan = document.getElementsByClassName('web')[0];
console.log(mainSpan);

mainSpan.style.color = 'purple';
mainSpan.classList.toggle('web');

