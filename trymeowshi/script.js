let chosenOption = "";

// Helper function to fade content
function fadeChange(newText, newButtons, imgSrc="") {
  const bubble = document.getElementById("bubble");
  const bubbleImage = document.getElementById("bubbleImage");

  bubble.style.opacity = 0;

  setTimeout(() => {
    document.getElementById("bubbleText").innerHTML = newText;

    if(imgSrc) {
      bubbleImage.src = imgSrc;
      bubbleImage.style.display = "block";
    } else {
      bubbleImage.style.display = "none";
    }

    document.getElementById("buttons").innerHTML = newButtons;

    bubble.style.opacity = 1;
  }, 300);
}

// START bubble
function startBubble() {
  chosenOption = "";
  fadeChange(
    "Hi helarievayoeth doongan mag clek kalung go sana bet mo🥺😛",
    `<button onclick="step1()">Start</button>`,
    "first.jpg"
  );
}

// Step 1: choose options
function step1() {
  fadeChange(
    "Choose an option:",
    `<button onclick="previewA()">clek kung wanaka nihilak</button>
     <button onclick="previewB()">clek kung nihilak paka</button>
     <button onclick="startBubble()">bomalek ka sa begenengs</button>`,
    "second.jpg"
  );
}

// Option A → final content with button to go back to options
function previewA() {
  chosenOption = "A";
  fadeChange(
    "HIIIII!!!! I know na koan clek ka ani kay wanaman ka nihilak kay gitulgan nagali k nimo haha k pero I'm here to koan say sorry if there are things nga nakapa overthink saimo or unsa ganun, plez wag ka mag make decisions directly without talking to me firzt kay ouch jud sha guyss yes. I WISH YOU A GREAT DAY AHEADDDD",
    `<button onclick="step1()">bomalek sa optionsz</button>`,
    "saA.jpg"
  );
}

// Option B → final content with button to go back to options
function previewB() {
  chosenOption = "B";
  fadeChange(
    "HELLOOOOOOOOOO!! mag cry kalung until you feel okay aron mapagawas imong gaka feel rn but always remember narako here aye I just want to say na I hope you'll be able to tell me things for me to understand you, don't think of it as if it's a burden to tell me how you felt in such things because I'm also trying pud biya ganun huhu. But I'm not here ha to hasten you in doing that because I know you're not that type of person so it isz okay raaa and plspls no more lying ganun bwhahaha. WISHING YOU ALL THE BEST IN LIFE IDLEEE!!",
    `<button onclick="step1()">Back to Options</button>`,
    "yes.png"
  );
}

// Initialize start bubble on page load
window.onload = startBubble;