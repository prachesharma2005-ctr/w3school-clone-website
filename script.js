import { Tutorials } from './data/Tutorials.js';
import { References } from './data/References.js';
import { ExercisesAndQuizzes } from './data/ExercisesAndQuizzes.js';

/***** **/
//store mobile menucontent
let mobileTutorialsContent = ""
let mobileReferencesContent = ""
let mobileExercisesContent = ""


//sectoion mobile btn
let menuBtnMobileEl = document.querySelector('#menu-btn-mobile')
let MenuMobileElopenBoolen = false
let mobileMenuNavEl = document.querySelector('#mobile-menu-nav')

menuBtnMobileEl.addEventListener('click', () => {
    if (MenuMobileElopenBoolen) {
        mobileMenuNavEl.style.display = 'none'
        MenuMobileElopenBoolen = false
    } else {
        mobileMenuNavEl.style.display = 'block'
        MenuMobileElopenBoolen = true
    }
})
let mobileNavCloseBtnEl = document.querySelector('#mobile-nav-close')
mobileNavCloseBtnEl.addEventListener('click', () => {
    mobileMenuNavEl.style.display = 'none'
    MenuMobileElopenBoolen = false
})


/*****  tutorial-btn-section*****/
const NestedNavigationContainerEl = document.getElementById("nested-navigation-container-id")
let TutorialEl = document.getElementById("tutorial-btn")
const nestedNavigationCloseBtn = document.getElementById("nested-navigation-close-btn")

TutorialEl.addEventListener("click", toggleTutorial)
nestedNavigationCloseBtn.addEventListener("click", closeMenuContent)
//menu close x
function closeMenuContent() {
    NestedNavigationContainerEl.classList.toggle("nested-navigation-hidden")

    //tutorial
    TutorialEl.classList.remove("bg-black")
    TutorialEl.classList.remove("text-white")

    //refernce
    referenceBtnEl.classList.remove("bg-black")
    referenceBtnEl.classList.remove("text-white")

    //exercise
    exerciseBtnEl.classList.remove("bg-black")
    exerciseBtnEl.classList.remove("text-white")
}
//tutorial section
function toggleTutorial() {
    TutorialEl.classList.toggle("bg-black")
    TutorialEl.classList.toggle("text-white")
    NestedNavigationContainerEl.classList.remove("nested-navigation-hidden")

    tutorialMenuDisplayAll()
    //refernce
    referenceBtnEl.classList.remove("bg-black")
    referenceBtnEl.classList.remove("text-white")

    //exercise
    exerciseBtnEl.classList.remove("bg-black")
    exerciseBtnEl.classList.remove("text-white")

}

/***** ***************/
//menu id 
let nestedNavigationContainerContentID = document.getElementById("nested-navigation-container-contentID")
let nestedNavigationHeading = ''
let nestedNavigationTab1 = ``
let nestedNavigationTab2 = ``
let nestedNavigationTab3 = ``
let nestedNavigationTab4 = ``

/***********mobile tutorial menu */
const tutorialMenuLinkMobileEl = document.getElementById("tutorial-menuLink-mobile")
let tutorialMenuMobileEl = document.getElementById("tutorial-menu-mobile")



tutorialMenuLinkMobileEl.addEventListener("click", () => {
    let tutorialMenuTabMobile = mobileTutorialsContent
    tutorialMenuDisplayAll()
    tutorialMenuLinkMobileEl.classList.toggle("mobile-menu-active")

    tutorialMenuMobileEl.innerHTML = tutorialMenuTabMobile
})

/***********mobile reference menu */
const ReferencesMenuLinkMobileEl = document.getElementById("References-menuLink-mobile")
let ReferencesMenuMobileEl = document.getElementById("References-menu-mobile")

ReferencesMenuLinkMobileEl.addEventListener("click", () => {
    referenceContent()
    let tutorialMenuTabMobile = mobileReferencesContent

    ReferencesMenuLinkMobileEl.classList.toggle("mobile-menu-active")

    ReferencesMenuMobileEl.innerHTML = tutorialMenuTabMobile
})

/***********mobile exercises menu */
const ExercisesMenuLinkMobileEl = document.getElementById("Exercises-menuLink-mobile")
let ExercisesMenuMobileEl = document.getElementById("Exercises-menu-mobile")

ExercisesMenuLinkMobileEl.addEventListener("click", () => {
    ExercisesContent()
    let tutorialMenuTabMobile = mobileExercisesContent

    ExercisesMenuLinkMobileEl.classList.toggle("mobile-menu-active")

    ExercisesMenuMobileEl.innerHTML = tutorialMenuTabMobile
})



function tutorialMenuDisplayAll() {
    nestedNavigationHeading = ''
    nestedNavigationTab1 = ``
    nestedNavigationTab2 = ``
    nestedNavigationTab3 = ``
    nestedNavigationTab4 = ``


    //heading
    nestedNavigationHeading += `<h1>${Tutorials.name}</h1>`

    //sum menu
    //1
    nestedNavigationTab1 = `<h2>${Tutorials.HTMLANDCSS.name}</h2>`
    Tutorials.HTMLANDCSS.menu.forEach(el => {
        nestedNavigationTab1 += `<a href="${el.link}">${el.title}</a>`
    })
    //2
    nestedNavigationTab2 = `<h2>${Tutorials.JavaScript.name}</h2>`
    Tutorials.JavaScript.menu.forEach(el => {
        nestedNavigationTab2 += `<a href="${el.link}">${el.title}</a>`
    })

    nestedNavigationTab2 += `<h2>${Tutorials.Programming.name}</h2>`
    Tutorials.Programming.menu.forEach(el => {
        nestedNavigationTab2 += `<a href="${el.link}">${el.title}</a>`
    })
    //3
    nestedNavigationTab3 = `<h2>${Tutorials.SeverSide.name}</h2>`
    Tutorials.SeverSide.menu.forEach(el => {
        nestedNavigationTab3 += `<a href="${el.link}">${el.title}</a>`
    })
    nestedNavigationTab3 += `<h2>${Tutorials.WebBuilding.name}</h2>`
    Tutorials.WebBuilding.menu.forEach(el => {
        nestedNavigationTab3 += `<a href="${el.link}">${el.title}</a>`
    })
    //4
    nestedNavigationTab4 = `<h2>${Tutorials.DataAnalysis.name}</h2>`
    Tutorials.DataAnalysis.menu.forEach(el => {
        nestedNavigationTab4 += `<a href="${el.link}">${el.title}</a>`
    })
    nestedNavigationTab4 += `<h2>${Tutorials.XMLTutorials.name}</h2>`
    Tutorials.XMLTutorials.menu.forEach(el => {
        nestedNavigationTab4 += `<a href="${el.link}">${el.title}</a>`
    })


    //render all the menu 

    nestedNavigationContainerContentID.innerHTML = `
${nestedNavigationHeading}
<div class="nested-navigation-container-content-data">
<div class="nested-navigation-item">
        ${nestedNavigationTab1}
        </div>
<div class="nested-navigation-item">
      ${nestedNavigationTab2}
        </div>
<div class="nested-navigation-item">
        ${nestedNavigationTab3}
        </div>
<div class="nested-navigation-item">
      ${nestedNavigationTab4}
        </div>
         </div
                   `
    mobileTutorialsContent = nestedNavigationHeading + nestedNavigationTab1 + nestedNavigationTab2 + nestedNavigationTab3 + nestedNavigationTab4


    nestedNavigationHeading = ''
    nestedNavigationTab1 = ``
    nestedNavigationTab2 = ``
    nestedNavigationTab3 = ``
    nestedNavigationTab4 = ``
}



//reference section javasecript
let referenceBtnEl = document.getElementById("reference-btn")

referenceBtnEl.addEventListener("click", () => {
    referenceBtnEl.classList.toggle("bg-black")
    referenceBtnEl.classList.toggle("text-white")
    NestedNavigationContainerEl.classList.remove("nested-navigation-hidden")


    //tutorial
    TutorialEl.classList.remove("bg-black")
    TutorialEl.classList.remove("text-white")

    //exercise
    exerciseBtnEl.classList.remove("bg-black")
    exerciseBtnEl.classList.remove("text-white")

    referenceContent()
})

function referenceContent() {
    nestedNavigationHeading = ''
    nestedNavigationTab1 = ``
    nestedNavigationTab2 = ``
    nestedNavigationTab3 = ``
    nestedNavigationTab4 = ``

    //heading
    nestedNavigationHeading += `<h1>${References.name}</h1>`

    //sum menu
    //1
    nestedNavigationTab1 += `<h2>${References.HTML.name}</h2>`
    References.HTML.menu.forEach(el => {
        nestedNavigationTab1 += `<a href="${el.link}">${el.title}</a>`
    })
    nestedNavigationTab1 += `<h2>${References.CSS.name}</h2>`
    References.CSS.menu.forEach(el => {
        nestedNavigationTab1 += `<a href="${el.link}">${el.title}</a>`
    })
    //2
    nestedNavigationTab2 += `<h2>${References.JavaScript.name}</h2>`
    References.JavaScript.menu.forEach(el => {
        nestedNavigationTab2 += `<a href="${el.link}">${el.title}</a>`
    })

    nestedNavigationTab2 += `<h2>${References.Programming.name}</h2>`
    References.Programming.menu.forEach(el => {
        nestedNavigationTab2 += `<a href="${el.link}">${el.title}</a>`
    })
    //3
    nestedNavigationTab3 += `<h2>${References.ServerSide.name}</h2>`
    References.ServerSide.menu.forEach(el => {
        nestedNavigationTab3 += `<a href="${el.link}">${el.title}</a>`
    })

    nestedNavigationTab3 += `<h2>${References.XML.name}</h2>`
    References.XML.menu.forEach(el => {
        nestedNavigationTab3 += `<a href="${el.link}">${el.title}</a>`
    })
    //4
    nestedNavigationTab4 += `<h2>${References.CharacterSets.name}</h2>`
    References.CharacterSets.menu.forEach(el => {
        nestedNavigationTab4 += `<a href="${el.link}">${el.title}</a>`
    })


    //render all the menu 

    nestedNavigationContainerContentID.innerHTML = `
${nestedNavigationHeading}
<div class="nested-navigation-container-content-data">
<div class="nested-navigation-item">
        ${nestedNavigationTab1}
        </div>
<div class="nested-navigation-item">
      ${nestedNavigationTab2}
        </div>
<div class="nested-navigation-item">
        ${nestedNavigationTab3}
        </div>
<div class="nested-navigation-item">
      ${nestedNavigationTab4}
        </div>
         </div
                   `

    mobileReferencesContent = nestedNavigationHeading + nestedNavigationTab1 + nestedNavigationTab2 + nestedNavigationTab3 + nestedNavigationTab4


    nestedNavigationHeading = ''
    nestedNavigationTab1 = ``
    nestedNavigationTab2 = ``
    nestedNavigationTab3 = ``
    nestedNavigationTab4 = ``
}

//exercise-btn
let exerciseBtnEl = document.getElementById("exercise-btn")
exerciseBtnEl.addEventListener("click", () => {
    exerciseBtnEl.classList.toggle("bg-black")
    exerciseBtnEl.classList.toggle("text-white")
    NestedNavigationContainerEl.classList.remove("nested-navigation-hidden")

    //tutorial
    TutorialEl.classList.remove("bg-black")
    TutorialEl.classList.remove("text-white")

    //refernce
    referenceBtnEl.classList.remove("bg-black")
    referenceBtnEl.classList.remove("text-white")
    ExercisesContent()

})

function ExercisesContent() {
    nestedNavigationHeading = ''
    nestedNavigationTab1 = ``
    nestedNavigationTab2 = ``
    nestedNavigationTab3 = ``
    nestedNavigationTab4 = ``

    //heading
    nestedNavigationHeading += `<h1>${ExercisesAndQuizzes.name}</h1>`

    //sum menu
    //1
    nestedNavigationTab1 += `<h2>${ExercisesAndQuizzes.Exercises.name}</h2>`
    ExercisesAndQuizzes.Exercises.menu.forEach(el => {
        nestedNavigationTab1 += `<a href="${el.link}">${el.title}</a>`
    })
    //2
    nestedNavigationTab2 += `<h2>${ExercisesAndQuizzes.Quizzes.name}</h2>`
    ExercisesAndQuizzes.Quizzes.menu.forEach(el => {
        nestedNavigationTab2 += `<a href="${el.link}">${el.title}</a>`
    })
    //3
    nestedNavigationTab3 += `<h2>${ExercisesAndQuizzes.Courses.name}</h2>`
    ExercisesAndQuizzes.Courses.menu.forEach(el => {
        nestedNavigationTab3 += `<a href="${el.link}">${el.title}</a>`
    })
    //4
    nestedNavigationTab4 += `<h2>${ExercisesAndQuizzes.Certificates.name}</h2>`
    ExercisesAndQuizzes.Certificates.menu.forEach(el => {
        nestedNavigationTab4 += `<a href="${el.link}">${el.title}</a>`
    })



    //render all the menu 

    nestedNavigationContainerContentID.innerHTML = `
${nestedNavigationHeading}
<div class="nested-navigation-container-content-data">
<div class="nested-navigation-item">
        ${nestedNavigationTab1}
        </div>
<div class="nested-navigation-item">
      ${nestedNavigationTab2}
        </div>
<div class="nested-navigation-item">
        ${nestedNavigationTab3}
        </div>
<div class="nested-navigation-item">
      ${nestedNavigationTab4}
        </div>
         </div
                   `

    mobileExercisesContent = nestedNavigationHeading + nestedNavigationTab1 + nestedNavigationTab2 + nestedNavigationTab3 + nestedNavigationTab4


    nestedNavigationHeading = ''
    nestedNavigationTab1 = ``
    nestedNavigationTab2 = ``
    nestedNavigationTab3 = ``
    nestedNavigationTab4 = ``
}



/******************************************************************************************************** ***/


const htmlCode = `<!DOCTYPE html>
 <html>
 <title> HTML Tutorial</title>
 <body>

 <h1> This is heading </h1>
 <p> This is paragraph.</p>

 </body>
 </html>

`
let htmlCodeEl = document.getElementById("htmlCode").innerText = htmlCode


const csscode = `body {
  background-color: lightblue;
}

h1 {
  color: white;
  text-align: center;
}

p {
  font-family: verdana;
}

`
let csscodeEl = document.getElementById("csscode").innerText = csscode

const jscriptcode = `<button onclick="myFunction()">Click Me!</button>
<script>
function myFunction() {
  let x = document.getElementById("demo");
  x.style.fontSize = "25px";
  x.style.color = "red";
}
</script
 

`
let jscriptcodeEl = document.getElementById("jscriptcode").innerText = jscriptcode

const Pythoncode = `
if 5 > 2:
  print("Five is greater than two!")

`
let PythoncodeEl = document.getElementById("Pythoncode").innerText = Pythoncode

const SQLcode = `
SELECT * FROM Customers
WHERE Country='Mexico';

`
let SQLcodeEl = document.getElementById("SQLcode").innerText = SQLcode


/************************************************************** **/
//code editor section
let ImageAnimationCodeEditor = document.getElementById("animationcodeeditorpart")
let codeeditorFrontendEl = document.getElementById("codeeditor-frontend")
let codeeditorBackendEl = document.getElementById("codeeditor-backend")

codeeditorBackendEl.addEventListener("click", () => {
    ImageAnimationCodeEditor.src = "https://www.w3schools.com/tryit/best2.webp"
    codeeditorFrontendEl.classList.toggle("active")
    codeeditorBackendEl.classList.toggle("active")
})
codeeditorFrontendEl.addEventListener("click", () => {
    ImageAnimationCodeEditor.src = "https://www.w3schools.com/codeeditor.gif"
    codeeditorFrontendEl.classList.toggle("active")
    codeeditorBackendEl.classList.toggle("active")
})


/************************howtosection slide img******************* **/
let howtosection_itemEl = document.querySelectorAll(".howtosection_item")
let ImageSlidePreveEl = document.getElementById("ImageSlidePreve")
let ImageSlideNextEl = document.getElementById("ImageSlideNext")
let slideImageCurrent = 0;
let howtosection_active_imageEl = document.querySelectorAll("ImageSliderActive")
let imageslideActive1El = document.getElementById("imageslideActive1")
let imageslideActive2El = document.getElementById("imageslideActive2")
let imageslideActive3El = document.getElementById("imageslideActive3")


function activeImageSlideDot(value) {
    switch (value) {
        case 0:
            imageslideActive1El.classList.add("activeImage")
            imageslideActive2El.classList.remove("activeImage")
            imageslideActive3El.classList.remove("activeImage")
            break;

        case -100:
            imageslideActive1El.classList.remove("activeImage")
            imageslideActive2El.classList.add("activeImage")
            imageslideActive3El.classList.remove("activeImage")
            break; 
            
        case -200:
            imageslideActive1El.classList.remove("activeImage")
            imageslideActive2El.classList.remove("activeImage")
            imageslideActive3El.classList.add("activeImage")
            break;    
    }
}

ImageSlideNextEl.addEventListener("click", nextSlideImage)


ImageSlidePreveEl.addEventListener("click", () => {
    if (slideImageCurrent < 0) {
        slideImageCurrent += 100
    }
    howtosection_itemEl.forEach(el => {
        el.style.transform = `translateX(${slideImageCurrent}%)`
    })

    activeImageSlideDot(slideImageCurrent)
})

function nextSlideImage() {
    if (slideImageCurrent <= 0 && slideImageCurrent >= -100) {
        slideImageCurrent -= 100
    }
    howtosection_itemEl.forEach(el => {
        el.style.transform = `translateX(${slideImageCurrent}%)`
    })
    activeImageSlideDot(slideImageCurrent)
}

function renderAllImageAutoMatic() {
    if (slideImageCurrent <= 0 && slideImageCurrent >= -100) {
        slideImageCurrent -= 100
    } else (
        slideImageCurrent = 0
    )
    howtosection_itemEl.forEach(el => {
        el.style.transform = `translateX(${slideImageCurrent}%)`
    })
    
    activeImageSlideDot(slideImageCurrent)

    console.log()
}
setInterval(renderAllImageAutoMatic, 2000)

console.log(howtosection_itemEl);



/************************lastpart******************* ***/
document.querySelectorAll('.social-icons i').forEach(icon => {
    icon.addEventListener('click', () => {
        console.log("Social icon clicked!");
    });
});

console.log("Footer loaded successfully.");