function calculateRectangleArea(){
    const lengthInput=document.getElementById('rectangle-length');
    const lengthText=lengthInput.value;
    const length = parseFloat(lengthText);
    console.log(length);
    // get width of the rectangle
    const widthInput =document.getElementById('rectangle-width');
    const widthText= widthInput.value;
    const width=parseFloat(widthText);
    console.log(width);
    // calculate
    const area =length * width;
    console.log('area of the rectangle :', area);
    // display
    const rectangleAreaSpan=document.getElementById('ractangle-area');
    rectangleAreaSpan.innerText=area;
}