function calculateTriangleArea(){
   const triangeleBaseInput=document.getElementById('triangle-base');
   const triangeleBaseText=triangeleBaseInput.value;
   const base =parseFloat(triangeleBaseText);


   const triangeleHeightInput=document.getElementById('triangle-height');
 const triangeleHeightText=triangeleHeightInput.value;
 const height=parseFloat(triangeleHeightText)
 

// calculate triangle area
const area=0.5 * base * height;
console.log('area',area);
const triangeleAreaSpan=document.getElementById('triangle-area');
triangeleAreaSpan.innerText =area;
}