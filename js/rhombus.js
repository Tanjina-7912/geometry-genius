 function calculateRhombusArea(){
     const rhombusb1Input=document.getElementById('rhombus-b1');
   const rhombusb1Text=rhombusb1Input.value;
   const b1 =parseFloat(rhombusb1Text);
console.log(b1)
   const rhombusb2Input=document.getElementById('rhombus-b2');
   const rhombusb2Text=rhombusb2Input.value;
   const b2=parseFloat(rhombusb2Text);
console.log(b2)
//    / calculate triangle area
const area=0.5 * b1 * b2;

const rhombusSpan=document.getElementById('rhombus-area');
rhombusSpan.innerText =area;
 }
