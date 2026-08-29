const micButton =
document.getElementById("micButton");

const speakButton =
document.getElementById("speakButton");

const language1 =
document.getElementById("language1");

const language2 =
document.getElementById("language2");

const originalText =
document.getElementById("originalText");

const translatedText =
document.getElementById("translatedText");

const conversation =
document.getElementById("conversation");

const swapButton =
document.getElementById("swapButton");

const autoSpeak =
document.getElementById("autoSpeak");


let currentTranslation = "";



micButton.addEventListener(
"click",
startListening
);



speakButton.addEventListener(
"click",
function() {

    speakTranslation(currentTranslation);

}
);



swapButton.addEventListener(
"click",
function() {

    const firstIndex =
    language1.selectedIndex;

    const secondIndex =
    language2.selectedIndex;


    const firstValue =
    language1.options[firstIndex].value;

    const firstText =
    language1.options[firstIndex].text;


    const secondValue =
    language2.options[secondIndex].value;

    const secondText =
    language2.options[secondIndex].text;


    selectLanguage(
        language1,
        secondValue
    );


    selectLanguage(
        language2,
        firstValue
    );

}
);



function selectLanguage(
    select,
    value
) {

    for (
        let i = 0;
        i < select.options.length;
        i++
    ) {

        if (
            select.options[i].value
            === value
        ) {

            select.selectedIndex = i;

            break;

        }

    }

}



function startListening() {


    const SpeechRecognition =

        window.SpeechRecognition ||

        window.webkitSpeechRecognition;


    if (!SpeechRecognition) {

        alert(
            "Speech recognition is not supported. Please use Google Chrome."
        );

        return;

    }


    const recognition =
    new SpeechRecognition();


    recognition.lang =
    language1.value;


    recognition.interimResults =
    false;


    recognition.maxAlternatives =
    1;


    micButton.innerText =
    "🎤 Listening...";


    recognition.start();



    recognition.onresult =
    function(event) {


        const text =

        event.results[0][0].transcript;


        originalText.innerText =
        text;


        translateText(text);

    };


    recognition.onerror =
    function(event) {

        micButton.innerText =
        "🎤 Speak";


        alert(
            "Microphone error: "
            + event.error
        );

    };


    recognition.onend =
    function() {

        micButton.innerText =
        "🎤 Speak";

    };

}



async function translateText(text) {


    translatedText.innerText =
    "Translating...";


    const sourceLanguage =

    language1.options[
        language1.selectedIndex
    ].dataset.translate;


    const targetLanguage =

    language2.options[
        language2.selectedIndex
    ].dataset.translate;


    try {


        const url =

        "https://api.mymemory.translated.net/get?q="

        + encodeURIComponent(text)

        + "&langpair="

        + sourceLanguage

        + "|"

        + targetLanguage;



        const response =
        await fetch(url);


        const data =
        await response.json();



        currentTranslation =

        data.responseData.translatedText;



        translatedText.innerText =
        currentTranslation;



        addConversation(
            text,
            currentTranslation
        );



        if (
            autoSpeak.checked
        ) {

            speakTranslation(
                currentTranslation
            );

        }


    }

    catch(error) {


        translatedText.innerText =

        "Translation failed. Please try again.";


        console.error(error);

    }

}



function speakTranslation(text) {


    if (!text) {

        return;

    }


    window.speechSynthesis.cancel();


    const speech =

    new SpeechSynthesisUtterance(
        text
    );


    speech.lang =
    language2.value;


    speech.rate =
    0.9;


    window.speechSynthesis.speak(
        speech
    );

}



function addConversation(
    original,
    translated
) {


    if (
        conversation.querySelector(
            ".empty"
        )
    ) {

        conversation.innerHTML =
        "";

    }


    const message =

    document.createElement("div");


    message.className =
    "message";


    message.innerHTML =

    "<strong>"
    +
    language1.options[
        language1.selectedIndex
    ].text
    +
    "</strong>"
    +
    original
    +
    "<br><br>"
    +
    "<strong>"
    +
    language2.options[
        language2.selectedIndex
    ].text
    +
    "</strong>"
    +
    translated;


    conversation.prepend(
        message
    );

}