// SCROLL TRIGGGER

// gsap.from("#page1 #box",{
//     scale:0,
//     delay:1,
//     duration:2,
//     rotate:360
// })
// gsap.from("#page2 #box",{
//     scale:0,
//     duration:2,
//     rotate:360,
//     scrollTrigger : {
//         trigger:"#page2 #box",
//         scroller:"body",
//         markers:true,
//         start: "top 60%"
//     }
// })


// gsap.from("#page2 h1",{
//     opcaity:0,
//     x:700,
//     duration:2,
//     scrollTrigger:{
//         markers: true,
//         trigger:"#page2 h1",
//         start:"top 50%"
//     }
// })


// gsap.from("#page2 h2",{
//     opcaity:0,
//     x:-700,
//     duration:2,
//     scrollTrigger:{
//         markers: true,
//         trigger:"#page2 h2",
//         start:"top 50%"
//     }
// })

// gsap.from("#page2 #box",{
//     scale:0,
//     duration:2,
//     rotate:360,
//     scrollTrigger : {
//         trigger:"#page2 #box",
//         scroller:"body",
//         markers:true,
//         start: "top 80%",
//         end:"top 30%",
//         scrub: 5 ,//Smothness of scrolling envent
//         pin:true //To pin the element on the scree
//     }
// })


gsap.to("#page2 h1",{
    transform:"translateX(-150%)",
    scrollTrigger:{
        trigger:"#page2",
        scroller:"body",
        // markers:true,
        start:"top 0%",
        end:"top -150%",
        scrub:2,
        pin:true
    }
})