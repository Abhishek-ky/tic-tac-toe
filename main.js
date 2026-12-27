let chance=0;
let gamover=false;
let arr=[-1,-1,-1,
         -1,-1,-1,
         -1,-1,-1];
let checkarr=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function clickHandle(id){
    function check(){
    for(let i=0;i<checkarr.length;i++){
        if(arr[checkarr[i][0]]!=-1 && arr[checkarr[i][0]]==arr[checkarr[i][1]] && arr[checkarr[i][1]]==arr[checkarr[i][2]]){
            gamover=true;
            document.querySelector('.win').innerHTML=`Player ${arr[checkarr[i][0]]} Win`;
            return;
        }
    }
    if(chance==9){
            document.querySelector('.win').innerHTML=`Draw`;
        }
    }
    return function(){
        if(gamover || arr[(id.charAt(3)-'0')-1]==1 || arr[(id.charAt(3)-'0')-1]==2) return;
        let box=document.querySelector(`#${id}`);
        if(chance%2==0){
            box.innerHTML='X';
            chance++;
        }
        else{
            box.innerHTML='O';
            chance++;
        }
        arr[(id.charAt(3)-'0')-1]=(chance%2==0) ? 2 : 1;
        check();
    }
}
document.querySelector('button').addEventListener('click',function(){
    window.location.reload();
})
document.getElementById('box1').onclick=clickHandle('box1');
document.getElementById('box2').onclick=clickHandle('box2');
document.getElementById('box3').onclick=clickHandle('box3');
document.getElementById('box4').onclick=clickHandle('box4');
document.getElementById('box5').onclick=clickHandle('box5');
document.getElementById('box6').onclick=clickHandle('box6');
document.getElementById('box7').onclick=clickHandle('box7');
document.getElementById('box8').onclick=clickHandle('box8');
document.getElementById('box9').onclick=clickHandle('box9');