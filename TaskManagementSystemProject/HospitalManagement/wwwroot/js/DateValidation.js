window.onload = function () {
    
    var d = new Date().toISOString().split('T')[0];
    //document.getElementsByName("DisableFutreDates")[0].setAttribute('max', d);
    //document.getElementsByName("DisablePastDates")[0].setAttribute('min', d);
    //var list, index;
    //list = document.getElementsByClassName("DisableFutreDates");
    //for (index = 0; index < list.length; ++index) {
    //    list[index].setAttribute('max', d);
    //}

    var listF, indexF;
    listF = document.getElementsByName("DisableFutreDates");
    for (indexF = 0; indexF < listF.length; ++indexF) {
        listF[indexF].setAttribute('max', d);
    }

    var listP, indexP;
    listP = document.getElementsByName("DisablePastDates");
    for (indexP = 0; indexP < listP.length; ++indexP) {
        listP[indexP].setAttribute('min', d);
    }


}