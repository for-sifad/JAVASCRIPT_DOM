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

const player = document.getElementsByClassName('players-card');

player[0].innerHTML = '<section> <ul> <li>Ronaldo</li> </ul> </section>';
console.log(player[0]);

const sections = document.querySelectorAll('section');
console.log(sections);

/*
// inline 
 for (const section of sections){
    console.log(section);

    section.style.backgroundColor = 'brown';
    section.style.color= 'white';
    section.style.padding= '10px';
    section.style.borderRadius = '10px';
    section.style.marginBottom= '10px';
};
*/

// Dynamic
for (const section of sections) {
    section.classList.add('section-card')
};

console.log(player[0].childNodes[0]);
console.log(player[0].childNodes[0].childNodes);
console.log(player[0].childNodes[0].childNodes[0].parentNode);
console.log(player[0].childNodes[0].childNodes[0].parentNode.parentNode);
console.log(player[0].childNodes[0].childNodes[0].parentNode.parentNode.parentNode);
console.log(player[0].childNodes[0].childNodes[0].parentNode.parentNode.parentNode.parentNode);

const newChild = document.createElement('li');
newChild.innerText = 'new ranna recipe';
const ranna = document.getElementById('ranna');
ranna.appendChild(newChild);

const container = document.getElementById('main-container');
console.log(container);

const ulSection = document.createElement('section');
container.appendChild(ulSection);

const ul = document.createElement('ul');
ulSection.appendChild(ul);

const li1 = document.createElement('li');
li1.innerText = 'Shundorbon';
ul.appendChild(li1);

const li2 = document.createElement('li');
li2.innerText = 'Bandorbon';
ul.appendChild(li2);

const li3 = document.createElement('li');
li3.innerText = 'Katabon';
ul.appendChild(li3);

const nextSection = document.createElement('section');
nextSection.innerHTML = `
<ul>
<li>lalalalala</li>
<li>kukurukkuuu</li>
<li>woaooooawaowaooooo</li>
</ul>
`;
container.appendChild(nextSection);










