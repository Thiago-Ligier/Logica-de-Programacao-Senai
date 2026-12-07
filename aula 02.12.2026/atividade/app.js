var filaDeVideos = [];
filaDeVideos [0] = `https://www.youtube.com/embed/Kc71KZG87X4?si=j67R0ZESVoSSZdJy`
filaDeVideos [1] = `https://www.youtube.com/embed/gAirINwjaxE?si=YAwYJQtHr1Cbwwnd`
filaDeVideos [2] = `https://www.youtube.com/embed/AcjZLz8SA30?si=gmwPMd5EpSzmqI7z`
filaDeVideos [3] = `https://www.youtube.com/embed/wTP2RUD_cL0?si=mC5k-GeRKJasqMIi`
filaDeVideos [4] = `https://www.youtube.com/embed/VcjzHMhBtf0?si=sKame1xQmwCx5EIW`

var videoEmExecucao = 0;
var contador = 0;

function proximoVideo() {
    if(filaDeVideos.length > 6){
        videoEmExecucao = contador
        const video = document.getElementById("video");
        video.src = filaDeVideos[videoEmExecucao];
        contador++;
    }
    else{
        contador = 0;
    }


    // videoEmExecucao = (videoEmExecucao + 1) % filaDeVideos.length;//
    // const video = document.getElementById("video");
    // video.src = filaDeVideos[videoEmExecucao];
}