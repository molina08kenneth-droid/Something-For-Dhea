
// PERSONAL SETTINGS

const SETTINGS = {
  passcode: "0308",
  recipient: "Jhaz Dhea Samson",
  from: "Joseph Kenneth Molina",

  message: `Merry Christmas

Hello! Gusto ko lang sabihin sa'yo na I like you. Noong unang pinakilala ka ni luis sa'kin, akala ko may pina-accept lang siya sa'kin. Sabi niya, may mag-a-add daw sa akin at i-accept ko raw. Hindi ko alam na ikaw pala 'yon. HAHAHA

Then, tinanong ko siya kung kaklase ka ba niya, and he said yes. We started talking about you, and honestly, I even stalked your profile a few times. Shhh HAHAHA

Kahit hindi pa tayo ganoon katagal nag-uusap, I really appreciate all the care and love you've shown me. Gusto ko lang malaman mo na I'll never stop caring about you. Even though there are times na parang nahihirapan na tayong mahanap ulit yung spark na meron tayo dati, I'll still choose to stay and continue caring for you.

Every time na nagca-call tayo, kinikilig talaga ako. (Nakakahiya HAHAHA) You're such a kind person, not just online but also in person. I still remember the first time we met, and I don't think I'll ever forget that moment. Pati na rin yung Mydy ko sa ig, HAHAHA

I hope we get to spend more time together and create more memories. Sana magkasama pa rin tayo hanggang sa mawasak ang mundo. (emz HAHAHA)

I love who you are, hindi lang dahil sa mga good sides na pinapakita mo sa'kin, but also because of the little things that make you who you are. Sana hindi mo maramdaman na kailangan mong baguhin yung sarili mo just to be accepted or loved. You can always be your true self around me. Wag kang mahiyang ipakita sa'kin yung totoong ikaw, whether it's your thoughts, feelings, or even your imperfections. I appreciate you for who you are, and I hope you never forget that. I love you just the way you are.

I love you so much! Hehe. I hope this little gift makes you smile and reminds you how special you are to me.

Merry Christmas once again `
};


// PERSONALIZE THE WEBSITE

document.querySelectorAll("[data-name]").forEach(el => {
  el.textContent = SETTINGS.recipient;
});

document.querySelectorAll("[data-from]").forEach(el => {
  el.textContent = SETTINGS.from;
});

document.getElementById("personalMessage").textContent = SETTINGS.message;


// SCREEN NAVIGATION

const screens = [...document.querySelectorAll(".screen")];

function showScreen(id) {
  screens.forEach(screen => {
    screen.classList.toggle("active", screen.id === id);
  });

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", () => {
    showScreen(button.dataset.next);
  });
});


// CHRISTMAS BACKGROUND MUSIC

const music = document.getElementById("bgMusic");

if (music) {
  music.volume = 0.4;
  music.loop = true;
}


// PASSCODE

let entered = "";

const dots = [...document.querySelectorAll("#codeDots span")];
const hint = document.getElementById("lockHint");

function updateDots() {
  dots.forEach((dot, i) => {
    dot.classList.toggle("filled", i < entered.length);
    dot.textContent = "∆";
  });
}

document.getElementById("keypad").addEventListener("click", event => {
  const key = event.target.closest("button")?.dataset.key;

  if (!key) return;

  if (key === "clear") {
    entered = entered.slice(0, -1);

  } else if (key === "enter") {

    if (entered === SETTINGS.passcode) {

      hint.textContent = "Welcome! Your surprise is ready ♡";

      // PLAY CHRISTMAS MUSIC
      if (music) {
        music.play().catch(error => {
          console.log("Music playback error:", error);
        });
      }

      showScreen("surpriseScreen");

    } else {
      hint.textContent = "Oops! Try again ∆";
      entered = "";
    }

  } else if (entered.length < 4) {
    entered += key;
  }

  updateDots();
});


// OPEN ENVELOPE

document.getElementById("openLetter").addEventListener("click", event => {
  event.currentTarget.classList.toggle("open");
});


// POLAROID PHOTO LIGHTBOX

const lightbox = document.getElementById("photoLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");

document.querySelectorAll(".polaroid img").forEach(photo => {
  photo.addEventListener("click", () => {
    lightboxImage.src = photo.src;
    lightbox.classList.add("active");
  });
});

closeLightbox.addEventListener("click", () => {
  lightbox.classList.remove("active");
});

lightbox.addEventListener("click", event => {
  if (event.target === lightbox) {
    lightbox.classList.remove("active");
  }
});
