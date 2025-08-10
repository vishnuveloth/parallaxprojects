
document.addEventListener('DOMContentLoaded', () => {
    const text = document.getElementById('Butterfly');
    const img2 = document.getElementById('img2');
    window.addEventListener('scroll', () => {
        let value = window.scrollY;
        text.style.marginTop = (value * 2.5) + 'px';
        img2.style.marginLeft = (value * 1.5) + 'px';
    });
});