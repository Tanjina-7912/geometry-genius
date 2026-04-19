function calculateParallelogamArea(){
    const baseInput=document.getElementById('parallelogam-b');
    const baseText=baseInput.value;
    const base = parseFloat(baseText);
    console.log(base);
    // get height of the rectangle
    const heightInput =document.getElementById('parallelogam-h');
    const heightText= heightInput.value;
    const height=parseFloat(heightText);
    console.log(height);
    // calculate
    const area =base * height;
    console.log('area of the rectangle :', area);
    // display
    const   parallelogamAreaSpan=document.getElementById('parallelogam-area');
    parallelogamAreaSpan.innerText=area;
}