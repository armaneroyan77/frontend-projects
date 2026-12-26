// const elements = document.querySelector(".main div");

// for(const element of elements){
//     element.onclick = makeRandom;
// }

// function makeRandom(event){
//     event.target.style.background = `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`;
// }

$('.main div').click(function(event){
    $(this).css('background', `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`);
}); 