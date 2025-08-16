
for(var i=25;i>0;i--){
    let slider = document.createElement("div");
    slider.setAttribute("class","slider animate");
    slider.setAttribute("id","slider"+i);
    document.getElementById("game").append(slider);
}

var sliderWidth =400;
function stopSliding(slider){
    var slidercurrent = document.getElementById("slider"+slider);
    var sliderAbove = document.getElementById("slider"+slider+1);
    if(slider==1){
         var sliderBelow = sliderCurrent;
    }else{
         var sliderBelow = document.getElementById("slider".concat(slider-1));
    }
    var left = window.getComputedstyle(sliderCurrent).getpropertyValue("left");
    slidercurrent.classList.remove("animate");
    slidercurrent.style.left = left;
    var width = parseInt(window.getComputedstyle(sliderCurrent).getpropertyValue("width"));
    var leftBelow = parseInt(window.getComputedstyle(sliderBelow).getpropertyValue("left"));
    parseInt(left);
    var difference = left - leftBelow;
    var absDifference = Math.abs(difference);
    if(difference>width||difference<-width){
        var score = "score: ".concat(slider-1);
        alter(score);
        Location.reload();
    }

    if(difference>0){
        left = left + absDifference;
    }else{
        left = left - difference;
        sliderCurrent.style.left = left.toString().concat("px");

   }
    var offset = (width - absDifference).toString().concat("px");
    sliderCurrent.style.width = offset;
    sliderAbove.style.width = offset;
    sliderAbove.style.visibility = "visible";
    slideWidth = sliderWidth + absDifference;
    document.documentElement.style.setproperty('--width', slideWidth) 
    var onclick = "stopSliding(" + (slider+1) + ")";
    document.getElementById("btn").setAttribute("onclick",onclick);
}
