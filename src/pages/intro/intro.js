// @order 0054
function intro(){mode('intro');if(CUR.art==='painted')bg('cover');else setScene({scene:firstEv().scene,fx:firstEv().fx});root.innerHTML=__LR_TEMPLATE__("src/pages/intro/intro.html")}
