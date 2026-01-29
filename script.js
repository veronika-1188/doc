document.addEventListener('DOMContentLoaded', function() {
    let btn = document.getElementById('btn');
    let styles = window.getComputedStyle(btn, '::before');
    let display = styles.getPropertyValue('display');
    const res = document.querySelector('.result__text');
    


    btn.addEventListener('click', (event)=>{
        event.preventDefault();

        res.style.display = "block";
        res.style.transition ="0.9s";
        btn.style.color ="#fff"
        btn.style.setProperty('--before-display', 'block');
        

          const styles = window.getComputedStyle(btn, '::before');
        console.log('Display после клика:', styles.display);
    
  
    })
});