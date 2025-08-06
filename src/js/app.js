window.addEventListener('DOMContentLoaded', () =>{
    const elementos = document.querySelectorAll('.fade-in-top');

    elementos.forEach((el, i) => {
        setTimeout(()=>{
            el.classList.add('visible');
        }, i * 1000);
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const modal = document.querySelector('#modal');
    const abrirBtn = document.querySelector('#comprarBtn');
    const cerrarBtn = document.querySelector('#cerrarModal');

    abrirBtn.addEventListener('click', () => {
        modal.showModal();
    })

    cerrarBtn.addEventListener('click', () =>{
        modal.close();
    })
})