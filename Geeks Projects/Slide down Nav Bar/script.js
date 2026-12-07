const navBar = document.getElementById('navBar');

window.onscroll = function() {
    scroll()
};

function scroll(){
    if(document.body.scrollTop > 20 || document.documentElement.scrollTop > 20){
        navBar.style.top = "0";
    }
    else{
        navBar.style.top = "-60px";
    }
}