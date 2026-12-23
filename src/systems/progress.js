// @order 0012
function rec(id){let e='',h=false;try{e=localStorage.getItem('lr17-ending-'+id)||(id===13?localStorage.getItem('lr17-ending')||'':'');h=localStorage.getItem('lr17-hope-'+id)==='1'||e==='Hopeful Road'}catch(x){}return {e,h}}

// @order 0013
function hopeCount(){return Object.keys(STAGES).filter(id=>rec(+id).h).length}
