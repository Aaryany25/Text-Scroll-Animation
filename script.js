let text = new SplitType('#Text',{types:'words'})
const scrollTL = gsap.timeline({
   scrollTrigger:{
        trigger:"#Text",
        
        scrub:true,
        pin:true
    }
})
scrollTL.from(text.words,{
    // yPercent:-30,
    willChange:"transform",
    opacity:0.5,
    stagger:0.2,
    delay:0.5,
    color:'#e61919ff'
 
})
scrollTL.to('#redText',{ color: '#ff0000ff' ,duration:1})
smoothScroll();
function smoothScroll() {
   const lenis = new Lenis()

   lenis.on('scroll', ScrollTrigger.update)

   gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
   })

   gsap.ticker.lagSmoothing(0)
}