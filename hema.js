for(var i=25;i>0;i--){
    let slider =document.createElement("div");
    slider.setAttribute("class","slider animate");
    slider.setAttribute("id","slider"+i);
    document.getElementById("game").append(slider);
}
function stopSliding(slider){
    var sliderCurrent = document.getElementById("slider".concat(slider));
    var sliderAbove = document.getElementById("slider".concat(slider+1));
     if(slider==1){
         var sliderBelow = sliderCurrent;
    }else{
         var sliderBelow = document.getElementById("slider".concat(slider-1));
    }
    var left = window.getComputedStyle(sliderCurrent).getPropertyValue("left");
    slidercurrent.classList.remove("animate");
    slidercurrent.style.left = left;
    var width = parseInt(window.getComputedstyle(sliderCurrent).getpropertyValue("width"));
    var leftBelow = parseInt(window.getComputedstyle(sliderBelow).getpropertyValue("left"));
    parseInt(left);
    var difference = left - leftBelow;
    var absDifference = Math.abs(difference);
    if(difference>0){
         left = left + absDifference;
    }else{
       left = left - difference;
       sliderCurrent.style.left = left.toString().concat("px");
    }

    var offset = (width - absDifference).tostring().concat("px");
    sliderCurrent.style.width = offset;
    sliderAbove.style.width = offset;
    sliderAbove.style.visibility = "visible";
    var onclick = "stopSliding(" + (slider+1) + ")";
    document.getElementById("btn").setAttribute("onclick",onclick);
}