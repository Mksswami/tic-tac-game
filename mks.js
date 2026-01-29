let btn=document.querySelectorAll(".button");
let re= document.querySelector(".re");
let conti=document.querySelectorAll(".conti");
let game=document.querySelectorAll(".game");
let w =document.querySelector("#w");
let n=document.querySelector(".n");
let h=document.querySelector(".h");
let turno=true;
let win =[[0,1,2],[0,3,6],[0,4,8],[1,4,7],[2,5,8],[2,4,6] ,[3,4,5] ,[6,7,8]];
btn.forEach(button =>{
    button.addEventListener("click",()=>{
        console.log("btn clik");
        
        if( turno){
            button.innerText="o"
            button.style.color="skyblue"
        ;
         turno=false;
            
        }else{
            button.innerText="x";
            turno=true;
            button.style.color="red"
        }
         button.disabled=true;
        
        checkwinner();
         
    })
})
const checkwinner =()=>{
    for(let pattern of win){
    let p1=btn[pattern [0]].innerText;
    let p2=btn[pattern[1]].innerText;
    let p3 =btn[pattern[2]].innerText;
    if(p1!=""&&p2!=""&&p3!=""){
        if(p1==p2&&p2==p3){
            console.log("winner",p1);
            showinner(p1);}
        
            }
        }
    }

    
    

let disable =()=>{
 for(let button of btn){
    button.disabled=true
 }
};
let enable
     =()=>{
 for(let button of btn){
    button.disabled=false;
    button.innerText="";
 }
}
let showinner=(winner)=>{
;
    h.classList.remove("hide");
    w.innerText=`jeet go ,${winner}`
    disable();
}
const rest =()=>{
    truno=true;
    enable();
     h.classList.add("hide")   ;

}
n.addEventListener("click",()=>{
    rest();
}
)
re.addEventListener("click",()=>{
    rest();
})