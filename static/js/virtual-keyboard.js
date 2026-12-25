// ==========================================
// BHU Bert Virtual Keyboard
// Step 1: Hindi keyboard
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const textarea = document.getElementById("vsTextArea");
    const languageSelect = document.getElementById("vsLanguageSelect");
    const keyboardContainer = document.getElementById("keyboardContainer");

    // Check that required elements exist
    if (!textarea || !languageSelect || !keyboardContainer) {
        console.error("Virtual keyboard: required elements not found.");
        return;
    }

    // Hindi keyboard layout
    const hindiKeyboard = [
        ["ौ", "ै", "ा", "ी", "ू", "ब", "ह", "ग", "द", "ज", "ड"],
        ["ो", "े", "्", "ि", "ु", "प", "र", "क", "त", "च", "ट"],
        ["ॉ", "ं", "म", "न", "व", "ल", "स", "श", "ष", "य"],
        ["अ", "आ", "इ", "ई", "उ", "ऊ", "ए", "ऐ", "ओ", "औ"],
        ["क", "ख", "ग", "घ", "च", "छ", "ज", "झ", "ट", "ठ"],
        ["ड", "ढ", "ण", "त", "थ", "द", "ध", "न", "प", "फ"],
        ["ब", "भ", "म", "य", "र", "ल", "व", "श", "स", "ह"],
        ["←", "Space", "⌫"]
    ];

    //Gujarati Keyboard Layout
    const gujaratiKeyboard = [
        ["ૌ", "ૈ", "ા", "ી", "ૂ", "બ", "હ", "ગ", "દ", "જ", "ડ"],
        ["ો", "ે", "્", "િ", "ુ", "પ", "ર", "ક", "ત", "ચ", "ટ"],
        ["ૉ", "ં", "મ", "ન", "વ", "લ", "સ", "શ", "ષ", "ય"],
        ["અ", "આ", "ઇ", "ઈ", "ઉ", "ઊ", "એ", "ઐ", "ઓ", "ઔ"],
        ["ક", "ખ", "ગ", "ઘ", "ચ", "છ", "જ", "ઝ", "ટ", "ઠ"],
        ["ડ", "ઢ", "ણ", "ત", "થ", "દ", "ધ", "ન", "પ", "ફ"],
        ["બ", "ભ", "મ", "ય", "ર", "લ", "વ", "શ", "સ", "હ"],
        ["←", "Space", "⌫"]
    ];
    // Marathi keyboard
    const marathiKeyboard = [
        ["ौ", "ै", "ा", "ी", "ू", "ब", "ह", "ग", "द", "ज", "ड"],
        ["ो", "े", "्", "ि", "ु", "प", "र", "क", "त", "च", "ट"],
        ["ॉ", "ं", "म", "न", "व", "ल", "स", "श", "ष", "य"],
        ["अ", "आ", "इ", "ई", "उ", "ऊ", "ए", "ऐ", "ओ", "औ"],
        ["क", "ख", "ग", "घ", "च", "छ", "ज", "झ", "ट", "ठ"],
        ["ड", "ढ", "ण", "त", "थ", "द", "ध", "न", "प", "फ"],
        ["ब", "भ", "म", "य", "र", "ल", "व", "श", "स", "ह"],
        ["ळ", "ज्ञ", "ऱ", "←", "Space", "⌫"]
    ];
    // Bengali keyboard
    const bengaliKeyboard = [
        ["ৌ", "ৈ", "া", "ী", "ূ", "ব", "হ", "গ", "দ", "জ", "ড"],
        ["ো", "ে", "্", "ি", "ু", "প", "র", "ক", "ত", "চ", "ট"],
        ["ং", "ঁ", "ম", "ন", "ব", "ল", "স", "শ", "ষ", "য"],
        ["অ", "আ", "ই", "ঈ", "উ", "ঊ", "এ", "ঐ", "ও", "ঔ"],
        ["ক", "খ", "গ", "ঘ", "চ", "ছ", "জ", "ঝ", "ট", "ঠ"],
        ["ড", "ঢ", "ণ", "ত", "থ", "দ", "ধ", "ন", "প", "ফ"],
        ["ব", "ভ", "ম", "য", "র", "ল", "শ", "স", "হ"],
        ["ড়", "ঢ়", "য়", "ৎ", "←", "Space", "⌫"]
    ];
    // Tamil keyboard
    const tamilKeyboard = [
        ["ெ", "ே", "ை", "ொ", "ோ", "ௌ", "க்", "ங்", "ச்", "ஞ்"],
        ["ட்", "ண்", "த்", "ந்", "ப்", "ம்", "ய்", "ர்", "ல்", "வ்"],
        ["ழ்", "ள்", "ற்", "ன்", "ஜ்", "ஷ்", "ஸ்", "ஹ்", "க்ஷ்"],
        ["அ", "ஆ", "இ", "ஈ", "உ", "ஊ", "எ", "ஏ", "ஐ", "ஒ"],
        ["ஓ", "ஔ", "க", "ங", "ச", "ஞ", "ட", "ண", "த", "ந"],
        ["ப", "ம", "ய", "ர", "ல", "வ", "ழ", "ள", "ற", "ன"],
        ["ஜ", "ஷ", "ஸ", "ஹ", "க்ஷ", "ஃ", "ஸ்ரீ"],
        ["←", "Space", "⌫"]
    ];
    // Telugu keyboard
    const teluguKeyboard = [
        ["ె", "ే", "ై", "ొ", "ో", "ౌ", "ం", "ః", "్", "ృ"],
        ["క", "ఖ", "గ", "ఘ", "ఙ", "చ", "ఛ", "జ", "ఝ", "ఞ"],
        ["ట", "ఠ", "డ", "ఢ", "ణ", "త", "థ", "ద", "ధ", "న"],
        ["ప", "ఫ", "బ", "భ", "మ", "య", "ర", "ల", "వ", "శ"],
        ["ష", "స", "హ", "ళ", "క్ష", "ఱ", "అ", "ఆ", "ఇ", "ఈ"],
        ["ఉ", "ఊ", "ఋ", "ఎ", "ఏ", "ఐ", "ఒ", "ఓ", "ఔ"],
        ["ా", "ి", "ీ", "ు", "ూ", "ె", "ే", "ై", "ొ", "ో"],
        ["ౌ", "ం", "ః", "్", "←", "Space", "⌫"]
    ];
    // Kannada keyboard
    const kannadaKeyboard = [
        ["ೆ", "ೇ", "ೈ", "ೊ", "ೋ", "ೌ", "ಂ", "ಃ", "್", "ೃ"],
        ["ಕ", "ಖ", "ಗ", "ಘ", "ಙ", "ಚ", "ಛ", "ಜ", "ಝ", "ಞ"],
        ["ಟ", "ಠ", "ಡ", "ಢ", "ಣ", "ತ", "ಥ", "ದ", "ಧ", "ನ"],
        ["ಪ", "ಫ", "ಬ", "ಭ", "ಮ", "ಯ", "ರ", "ಲ", "ವ", "ಶ"],
        ["ಷ", "ಸ", "ಹ", "ಳ", "ೞ", "ಅ", "ಆ", "ಇ", "ಈ", "ಉ"],
        ["ಊ", "ಋ", "ಎ", "ಏ", "ಐ", "ಒ", "ಓ", "ಔ", "ಕ", "ಗ"],
        ["ಾ", "ಿ", "ೀ", "ು", "ೂ", "ೃ", "ೆ", "ೇ", "ೈ", "ೊ"],
        ["ೋ", "ೌ", "ಂ", "ಃ", "್", "←", "Space", "⌫"]
    ];
    // Malayalam keyboard
    const malayalamKeyboard = [
        ["െ", "േ", "ൈ", "ൊ", "ോ", "ൌ", "ം", "ഃ", "്", "ൃ"],
        ["ക", "ഖ", "ഗ", "ഘ", "ങ", "ച", "ഛ", "ജ", "ഝ", "ഞ"],
        ["ട", "ഠ", "ഡ", "ഢ", "ണ", "ത", "ഥ", "ദ", "ധ", "ന"],
        ["പ", "ഫ", "ബ", "ഭ", "മ", "യ", "ര", "ല", "വ", "ശ"],
        ["ഷ", "സ", "ഹ", "ള", "ഴ", "റ", "അ", "ആ", "ഇ", "ഈ"],
        ["ഉ", "ഊ", "ഋ", "എ", "ഏ", "ഐ", "ഒ", "ഓ", "ഔ"],
        ["ാ", "ി", "ീ", "ു", "ൂ", "ൃ", "െ", "േ", "ൈ", "ൊ"],
        ["ോ", "ൌ", "ം", "ഃ", "്", "←", "Space", "⌫"]
    ];
    // Punjabi keyboard
    const punjabiKeyboard = [
        ["ੌ", "ੈ", "ਾ", "ੀ", "ੂ", "ਬ", "ਹ", "ਗ", "ਦ", "ਜ", "ਡ"],
        ["ੋ", "ੇ", "੍", "ਿ", "ੁ", "ਪ", "ਰ", "ਕ", "ਤ", "ਚ", "ਟ"],
        ["ੰ", "ੱ", "ਮ", "ਨ", "ਵ", "ਲ", "ਸ", "ਸ਼", "ਯ", "ੜ"],
        ["ਅ", "ਆ", "ਇ", "ਈ", "ਉ", "ਊ", "ਏ", "ਐ", "ਓ", "ਔ"],
        ["ਕ", "ਖ", "ਗ", "ਘ", "ਙ", "ਚ", "ਛ", "ਜ", "ਝ", "ਞ"],
        ["ਟ", "ਠ", "ਡ", "ਢ", "ਣ", "ਤ", "ਥ", "ਦ", "ਧ", "ਨ"],
        ["ਪ", "ਫ", "ਬ", "ਭ", "ਮ", "ਯ", "ਰ", "ਲ", "ਵ", "ਸ"],
        ["ਹ", "ੜ", "ਸ਼", "ਖ਼", "ਗ਼", "ਜ਼", "ਫ਼", "←", "Space", "⌫"]
    ];
    // Assamese keyboard
    const assameseKeyboard = [
        ["ৌ", "ৈ", "া", "ী", "ূ", "ব", "হ", "গ", "দ", "জ", "ড"],
        ["ো", "ে", "্", "ি", "ু", "প", "ৰ", "ক", "ত", "চ", "ট"],
        ["ং", "ঁ", "ম", "ন", "ৱ", "ল", "স", "শ", "ষ", "য"],
        ["অ", "আ", "ই", "ঈ", "উ", "ঊ", "এ", "ঐ", "ও", "ঔ"],
        ["ক", "খ", "গ", "ঘ", "ঙ", "চ", "ছ", "জ", "ঝ", "ঞ"],
        ["ট", "ঠ", "ড", "ঢ", "ণ", "ত", "থ", "দ", "ধ", "ন"],
        ["প", "ফ", "ব", "ভ", "ম", "য", "ৰ", "ল", "ৱ", "শ"],
        ["ষ", "স", "হ", "ড়", "ঢ়", "য়", "ৎ", "←", "Space", "⌫"]
    ];
    // Odia keyboard
    const odiaKeyboard = [
        ["ୌ", "ୈ", "ା", "ୀ", "ୂ", "ବ", "ହ", "ଗ", "ଦ", "ଜ", "ଡ"],
        ["ୋ", "େ", "୍", "ି", "ୁ", "ପ", "ର", "କ", "ତ", "ଚ", "ଟ"],
        ["ଂ", "ଁ", "ମ", "ନ", "ୱ", "ଲ", "ସ", "ଶ", "ଷ", "ୟ"],
        ["ଅ", "ଆ", "ଇ", "ଈ", "ଉ", "ଊ", "ଏ", "ଐ", "ଓ", "ଔ"],
        ["କ", "ଖ", "ଗ", "ଘ", "ଙ", "ଚ", "ଛ", "ଜ", "ଝ", "ଞ"],
        ["ଟ", "ଠ", "ଡ", "ଢ", "ଣ", "ତ", "ଥ", "ଦ", "ଧ", "ନ"],
        ["ପ", "ଫ", "ବ", "ଭ", "ମ", "ଯ", "ର", "ଲ", "ଳ", "ୱ"],
        ["ଶ", "ଷ", "ସ", "ହ", "କ୍ଷ", "ଜ୍ଞ", "←", "Space", "⌫"]
    ];

    // Create keyboard buttons
    function createKeyboard(layout) {

        keyboardContainer.innerHTML = "";

        const keyboard = document.createElement("div");
        keyboard.className = "virtual-keyboard";

        layout.forEach(function (row) {

            const rowElement = document.createElement("div");
            rowElement.className = "keyboard-row";

            row.forEach(function (key) {

                const button = document.createElement("button");

                button.type = "button";
                button.className = "keyboard-key";
                button.textContent = key;

                if (key === "Space") {
                    button.classList.add("space-key");
                }

                if (key === "⌫") {
                    button.classList.add("backspace-key");
                }

                if (key === "←") {
                    button.classList.add("delete-key");
                }

                button.addEventListener("click", function () {
                    handleKeyPress(key);
                });

                rowElement.appendChild(button);
            });

            keyboard.appendChild(rowElement);
        });

        keyboardContainer.appendChild(keyboard);
    }

    // Handle keyboard button press
    function handleKeyPress(key) {

        if (key === "⌫") {
            textarea.value = textarea.value.slice(0, -1);

        } else if (key === "Space") {
            textarea.value += " ";

        } else if (key === "←") {
            textarea.value = textarea.value.slice(0, -1);

        } else {
            textarea.value += key;
        }

        // Trigger input event so character counter updates
        textarea.dispatchEvent(new Event("input", {
            bubbles: true
        }));

        textarea.focus();
    }

    // Change keyboard when language changes
    function updateKeyboard() {

    const selectedLanguage = languageSelect.value;

    console.log("Selected language:", selectedLanguage);

    // Bhojpuri is also written in Devanagari, so it uses the Hindi layout
    if (selectedLanguage === "hindi" || selectedLanguage === "bhojpuri") {

        createKeyboard(hindiKeyboard);

    } else if (selectedLanguage === "gujarati") {

        createKeyboard(gujaratiKeyboard);

    } else if (selectedLanguage === "marathi") {

        createKeyboard(marathiKeyboard);

    } else if (selectedLanguage === "bengali") {

    createKeyboard(bengaliKeyboard);

    } else if (selectedLanguage === "tamil") {

    createKeyboard(tamilKeyboard);

    } else if (selectedLanguage === "telugu") {

    createKeyboard(teluguKeyboard);

    } else if (selectedLanguage === "kannada") {

    createKeyboard(kannadaKeyboard);

    } else if (selectedLanguage === "malayalam") {

    createKeyboard(malayalamKeyboard);

    } else if (selectedLanguage === "punjabi") {

    createKeyboard(punjabiKeyboard);
    
    } else if (selectedLanguage === "assamese") {

    createKeyboard(assameseKeyboard);

    } else if (selectedLanguage === "odia") {

    createKeyboard(odiaKeyboard);
    } else {

        // Temporary English keyboard
        createKeyboard([
            ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
            ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
            ["Z", "X", "C", "V", "B", "N", "M"],
            ["←", "Space", "⌫"]
        ]);
    }
}

    // Automatically change keyboard when language changes
    languageSelect.addEventListener("change", updateKeyboard);

    // Show Hindi keyboard automatically when page loads
    updateKeyboard();

});