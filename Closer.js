// closer hota hai function jo kisi parent func ke ander ho aur funxtion return ho raha ho and returing fun use kare parent func ka koi varible 

function abcd(){
    var a=19

    return function(){
        console.log(a)
    }
}
//abcd()--output(black space) always called secand fnc 

const fnc=abcd()
fnc()

//notes-closer always make a backlink(make a copy) of all varible of parent function 