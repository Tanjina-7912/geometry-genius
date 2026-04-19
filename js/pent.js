function calculatePentagonArea(){
    const pentagonpInput=document.getElementById('pentagon-p');
    const pentagonpText=pentagonpInput.value
const para=parseFloat(pentagonpText);

    const pentagonbInput=document.getElementById('pentagon-b');
    const pentagonbText=pentagonbInput.value
const bar=parseFloat(pentagonbText);

// calculate


const area=0.5 * para * bar;

const pentagonSpan=document.getElementById('pentagon-area');
pentagonSpan.innerText =area;
};
