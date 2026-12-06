

const qrElement = document.getElementById("qrcode");

if (qrElement && typeof QRCode !== "undefined") {
    const surpriseLink = new URL(
        "surprise.html",
        window.location.href
    ).href;

    new QRCode(qrElement, {
        text: surpriseLink,
        width: 145,
        height: 145,
        colorDark: "#111111",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });
}


window.addEventListener("load", function() {

    // Show birthday picture after 3 seconds
    setTimeout(function() {

        document.querySelector(".birthday-art")
            .classList.add("show-art");

    }, 3000);

    // Show question after 4.5 seconds
    setTimeout(function() {

        document.getElementById("birthdayQuestion")
            .classList.add("show-question");

    }, 4500);

});


function sayYes() {
    document.getElementById("birthdayScene").hidden = true;

    document.getElementById("balloonGame").hidden = false;
}


function sayNo() {

    document.getElementById("answerMessage").innerHTML =
        "Oops! You can't escape the surprises! 😂💕";

}

/* =========================
   CANDLE BLOWING FEATURE
========================= */

// Open candle slide
function showCandleSlide() {
    document.getElementById("specialSlide").hidden = true;
    document.getElementById("candleSlide").hidden = false;
}


// Microphone variables
let candleAudioStream = null;
let candleAudioContext = null;
let candleAnimation = null;
let candleBlown = false;
let blowCounter = 0;


// Start microphone
async function startMicrophone() {

    const message = document.getElementById("micMessage");
    const button = document.getElementById("micButton");
    const status = document.getElementById("micStatus");

    if (!navigator.mediaDevices ||
        !navigator.mediaDevices.getUserMedia) {

        status.innerText =
            "Please open your website using HTTPS or localhost.";

        return;
    }

    try {

        candleAudioStream =
            await navigator.mediaDevices.getUserMedia({
                audio: true
            });

        const AudioContextClass =
            window.AudioContext || window.webkitAudioContext;

        candleAudioContext = new AudioContextClass();

        await candleAudioContext.resume();

        const microphone =
            candleAudioContext.createMediaStreamSource(
                candleAudioStream
            );

        const analyser =
            candleAudioContext.createAnalyser();

        analyser.fftSize = 2048;

        microphone.connect(analyser);

        const audioData =
            new Float32Array(analyser.fftSize);

        button.style.display = "none";

        status.innerText = "Microphone is ON 🎤";

        message.innerText =
            "Now blow gently into your microphone! 💨";

        function detectBlowing() {

            if (candleBlown) return;

            analyser.getFloatTimeDomainData(audioData);

            let sum = 0;

            for (let i = 0; i < audioData.length; i++) {

                sum += audioData[i] * audioData[i];

            }

            const volume =
                Math.sqrt(sum / audioData.length);

            // Detect sustained loud sound
            if (volume > 0.03) {

                blowCounter++;

            } else {

                blowCounter = 0;

            }

            // Approximately half a second of loud sound
            if (blowCounter >= 35) {

                blowOutCandle();

                return;
            }

            candleAnimation =
                requestAnimationFrame(detectBlowing);
        }

        detectBlowing();

    } catch (error) {

        console.error(error);

        status.innerText =
            "Please allow microphone permission and try again.";

        button.style.display = "inline-block";

    }
}


// Candle goes out
function blowOutCandle() {

    if (candleBlown) return;

    candleBlown = true;

    cancelAnimationFrame(candleAnimation);

    document.getElementById("candleFlame")
        .classList.add("blown");

    document.getElementById("micMessage")
        .innerText = "You did it! Happy Birthday! 🎉";

    document.getElementById("micStatus")
        .innerText = "Candle blown successfully! 💗";

    // Stop microphone after blowing
    if (candleAudioStream) {

        candleAudioStream.getTracks().forEach(track => {
            track.stop();
        });

    }

    if (candleAudioContext) {
        candleAudioContext.close();
    }

    // Show wish screen
    setTimeout(function() {

        document.getElementById("wishScreen").style.display =
            "flex";

    }, 1500);

}


// Final birthday message
function finishWish() {
    document.getElementById("wishScreen").style.display = "none";
    document.getElementById("candleSlide").hidden = true;
    document.getElementById("bouquetSlide").hidden = false;

    showBouquetMessages();
}


function showBouquetMessages() {
    const messages = document.querySelectorAll(
        "#bouquetSlide .bouquet-message"
    );

    messages.forEach((message) => {
        message.style.animation = "none";
        void message.offsetWidth;
        message.style.animation = "";
    });

    // Last message animation complete hone par next slide
    const lastMessage = messages[messages.length - 1];

    lastMessage.addEventListener("animationend", function () {
        document.getElementById("bouquetSlide").hidden = true;
        document.getElementById("letterSlide").hidden = false;
    }, { once: true });
}


function typeLetter() {
  const message = `I just wanna say thank you for being the most amazing friend I could ever ask for. Thank you for listening to my stories, my random rants, and all the little things I overthink.

Thank you for being there every time I needed someone to talk to, someone who wouldn't judge, someone who simply stays.

Nothing can really express how lucky and grateful I am to have you in my life. You make the hard days easier and the good days even brighter.

You're the kind of friend people spend years hoping to find, and somehow I got to call you mine.

Please remember that I'm always here for you too — if you ever need a place to rest your thoughts or a shoulder to lean on.

You're never alone. I love you, truly.`;

  const letter = document.getElementById("typedLetter");
  if (!letter) return;

  letter.innerHTML = "";
  const words = message.split(/\s+/);
  let index = 0;

  const timer = setInterval(() => {
    letter.textContent += (index === 0 ? "" : " ") + words[index];
    index++;

    if (index >= words.length) {
    clearInterval(timer);

    setTimeout(function () {
        document.getElementById("letterMessageSlide").hidden = true;
        document.getElementById("giftSlide").hidden = false;
    }, 1000);
}
  }, 180);
}


function openLetter() {
    const envelope = document.getElementById("envelope");

    envelope.classList.add("open");

    setTimeout(function () {
        document.getElementById("letterSlide").hidden = true;
        document.getElementById("letterMessageSlide").hidden = false;

        typeLetter();
    }, 3000);
}

let giftTaps = 0;

function tapGift() {
    giftTaps++;

    document.getElementById("giftCount").textContent = giftTaps;

    if (giftTaps === 3) {
        document.getElementById("giftSlide").hidden = true;
        document.getElementById("photoSlide").hidden = false;
    }
}

