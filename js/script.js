

let hoverMessage = document.querySelector('#message').textContent;
console.log(hoverMessage);

function upDate(previewPic){

    document.getElementById('message').style.backgroundImage = "url('" + previewPic.src + "')";
    document.getElementById('message').innerHTML = previewPic.alt;
}
    
function unDo(){
    console.log(hoverMessage);
    document.getElementById('message').style.backgroundImage = "url('')";
    document.getElementById('message').innerHTML = hoverMessage;
}

