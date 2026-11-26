import gsap from "gsap"
import { Draggable } from "gsap/Draggable"
import { InertiaPlugin } from "gsap/InertiaPlugin"

gsap.registerPlugin(Draggable, InertiaPlugin)

import { SplitText } from "gsap/SplitText"

gsap.registerPlugin(SplitText)

import { ScrollToPlugin } from "gsap/ScrollToPlugin"

gsap.registerPlugin(ScrollToPlugin)

import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function gsapAnimations() {

  // ScrollTrigger + SplitText

  const tableauDeLettres = SplitText.create("#abra", { type: "chars" })
  gsap.from(tableauDeLettres.chars, {
    y: 80,
    opacity: 0,
    rotation: gsap.utils.random(-40, 40),
    stagger: 0.05,
    ease: "back.out(2)",

    scrollTrigger: {
      trigger: "#abra",   // QUOI : l'élément qui déclenche
      start: "top 80%",
      end: "top 40%",
      scrub: 1,
    }
  })

  const tableauDeLettres2 = SplitText.create("#cada", { type: "chars" })
  gsap.from(tableauDeLettres2.chars, {
    y: 80,
    opacity: 0,
    rotation: gsap.utils.random(-40, 40),
    stagger: 0.05,
    ease: "back.out(2)",

    scrollTrigger: {
      trigger: "#abra",   // QUOI : l'élément qui déclenche
      start: "top 50%",
      end: "top 10%",
      scrub: 1,
    }
  })

  const tableauDeLettres3 = SplitText.create("#bra", { type: "chars" })
  gsap.from(tableauDeLettres3.chars, {
    y: 80,
    opacity: 0,
    rotation: gsap.utils.random(-40, 40),
    stagger: 0.05,
    ease: "back.out(2)",

    scrollTrigger: {
      trigger: "#abra",   // QUOI : l'élément qui déclenche
      start: "top 5%",
      scrub: 1,
    }
  })




  // Draggable + SplitText

  const tableauDeMots = SplitText.create("#cta", { type: "words" })

  Draggable.create("#ingredient", {
    type: "x,y",           // options : "x", "y" et ou "rotation"
    bounds: "header",        // ne sort pas de cette zone
    inertia: true,          // glisse un peu après le lâcher (InertiaPlugin)

    onDragEnd() {
      // S'il y a 50% de chevauchement
      if (this.hitTest("#chaudron", "50%")) {
        // Animation A
        gsap.timeline()
          .to("#ingredient", { scale: 0, autoAlpha: 0, duration: 0.3, ease: "back.in(2)", })
          .to("#chaudron", { transformOrigin: "50% 100%", scaleX: 1.1, scaleY: 0.9, duration: 0.15, yoyo: true, repeat: 1, })
          .to("#cta", { autoAlpha: 1, })
          .from(tableauDeMots.words, { y: 40, opacity: 0, rotation: gsap.utils.random(-100, 100), duration: 0.6, ease: "back.out(2)", stagger: 0.5, })
      } else {
        gsap.to("#ingredient", {
          x: 0,
          y: 0,
          duration: 0.6,
          ease: "elastic.out(1, 0.3)"
        });
      }
    }
  })
  // ScrollTo
  document.querySelector("#cta").addEventListener("click", () => {
    gsap.to(window, {
      duration: 5,
      ease: "power1.inOut",
      scrollTo: { y: "max" }  
    })
  })

  // Finition
  gsap.fromTo(".bulle", 
  { 
    x: 0, 
    y: 0,
    scale: 0,
  },
  { 
    x: () => gsap.utils.random(-10, 10), 
    y: () => gsap.utils.random(-100, -15),
    scale: () => gsap.utils.random(0.6, 1.3),
    duration: () => gsap.utils.random(0.8, 1.6),
    ease: "power1.out", 

    stagger: {
    each: 0.3,
    from: "random",
  },

  repeat: -1,
  repeatRefresh: true,
  });

  gsap.to("#grenouille", {
  scaleY: 1.1,
  transformOrigin: "bottom center",
  ease: "linear",
  duration: 0.8,
  yoyo: true,
  repeat: -1,
});
}
