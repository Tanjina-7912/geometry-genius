function calculateEllipseArea(){
    const ellipseAInput=document.getElementById('ellipse-a');
    const ellipseAText=ellipseAInput.value;
    const a=parseFloat(ellipseAText);

    const ellipseBInput=document.getElementById('ellipse-a');
    const ellipseBText=ellipseBInput.value;
    const b=parseFloat(ellipseBText);

    const area=3.1416 * a *b;
    const ellipseSpan=document.getElementById('ellipse-area');
ellipseSpan.innerText =area;
}