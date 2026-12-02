


const reactButton=document.getElementById("submit")

 reactButton.addEventListener("click",function(){


  const wert=Number(document.getElementById("bz").value);
  const einheit=document.getElementById("einheit").value;
  const ausgabe=document.getElementById("zuckerInMg");


  if(wert<=0){
    ausgabe.textContent="Bitte einen gültigen Wert als 0 eingeben"
    return;
  }


  let mg;
  let mmol;


  if(einheit==="mg"){
    mg=wert;
    mmol=wert/18.018;
  }
  else{
     mmol = wert;
    mg = wert * 18.018;
  }

  let bewertung="";
  if(mg<70){
    bewertung="Unterzuckerung";
  }
  else if(mg<=100){
    bewertung="Normaler Blutzucker";
  }
  else{
    bewertung="Überzuckerung"
  }
  ausgabe.textContent=`${mg.toFixed(0)}mg/dl|${mmol.toFixed(1)} mmol/l (${bewertung})`;
   /*

   Wert in mg/dl=Wert in mmol/lX18.018

   von mg/dl nach mmol/l=Wert in mg/dl/18.018


   */


    


  

 })