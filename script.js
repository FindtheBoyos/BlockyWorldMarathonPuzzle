
const levels = {
    "/start": {
        title: "",
        image: "Images/bworldm.png",
        text: "Lets see you prove yourself worthy of obtaining the legendary NotBoyo! Obviously this is inspired by NotHChom from ftc so have fun..",
    },

    "/StartingPoint": {
        title: "What do we do here?",
        image: "Images/level1.png",
        text: "What a cool cabin."
    },

    "/Enter": {
        title: "I wish to know how many lights exist in the place where we live.",
        image: "Images/level2.png",
        text: "The ones who lit my path when i was in that marathon shall be included."
    },

    "/Eight": {
        title: "Those are some very pretty flowers..",
        image: "Images/level3.png",
        text: "I dont like when those different colors are toguether though , it looks like a abstract mess!",
        // R=1,P=2,C=3,B=-2,O=1
    },

    "/134": {
        title: "",
        image: "Images/level4.png",
        text: "                                                                                                                                                                                                                                 imagine wasting your time"
    },

    "/627780": {
        title: "",
        image: "Images/level5.png",
        text: ""
         // they are so HUNGRY bro
    },

    "/HUNGRY": {
        title: "I love retroslop",
        image: "Images/level6.png",
        text: "	Wkh krw phow wkh frog dqg glvvdshdu lq wkh surfhvv , krz pdqb ri hdfk duh ohiw?"
    },

    "/01": {
        title: "When was my name",
        image: "Images/level7.png",
        text: "i forgot whAt to say erm uhh ehh i think it was when was my name used in aDDition classEs idk bro i forgot gooDluck sorry"
    },

    "/1835": {
        title: "",
        image: "Images/level8.png",
        text: "When something works , who gets above?"
    },

    "/Blue": {
        title: "LEVEL 9",
        image: "Images/level9.png",
        text: "Level 9 text goes here."
    },

    "/LEVEL10": {
        title: "LEVEL 10",
        image: "Images/level10.png",
        text: "Level 10 text goes here."
    },

    "/LEVEL11": {
        title: "LEVEL 11",
        image: "Images/level11.png",
        text: "Level 11 text goes here."
    },

    "/LEVEL12": {
        title: "LEVEL 12",
        image: "Images/level12.png",
        text: "Level 12 text goes here."
    },

    "/LEVEL13": {
        title: "LEVEL 13",
        image: "Images/level13.png",
        text: "Level 13 text goes here."
    },

    "/LEVEL14": {
        title: "LEVEL 14",
        image: "Images/level14.png",
        text: "Level 14 text goes here."
    },

    "/LEVEL15": {
        title: "LEVEL 15",
        image: "Images/level15.png",
        text: "Level 15 text goes here."
    },

    "/LEVEL16": {
        title: "LEVEL 16",
        image: "Images/level16.png",
        text: "Level 16 text goes here."
    },

    "/hints": {
        title: "BlockyWorldMarathon - Hints",
        text: "Here are the hints for all 16 levels."
    }
};

function loadLevel() {
    const path = window.location.hash.replace("#", "") || "/start";
    const level = levels[path];

    if (level) {
        document.body.style.backgroundColor =
            path === "/627780" ? "white" : "";

        document.body.innerHTML = `
            <h1>${level.title}</h1>

            ${level.image ? `<img src="${level.image}" alt="Puzzle image">` : ""}

            <p class="level-text">${level.text}</p>

            ${path === "/start" ? `
                <p>Your journey starts here:</p>
                <p><a href="#/StartingPoint">#/StartingPoint</a></p>
                <p><a href="#/hints">View hints for all 16 levels</a></p>
            ` : ""}

            ${path === "/hints" ? `
                <h2>Level Hints</h2>
                <p>Level 1: Hint coming soon.</p>
                <p>Level 2: Hint coming soon.</p>
                <p>Level 3: Hint coming soon.</p>
                <p>Level 4: Hint coming soon.</p>
                <p>Level 5: Hint coming soon.</p>
                <p>Level 6: Hint coming soon.</p>
                <p>Level 7: Hint coming soon.</p>
                <p>Level 8: Hint coming soon.</p>
                <p>Level 9: Hint coming soon.</p>
                <p>Level 10: Hint coming soon.</p>
                <p>Level 11: Hint coming soon.</p>
                <p>Level 12: Hint coming soon.</p>
                <p>Level 13: Hint coming soon.</p>
                <p>Level 14: Hint coming soon.</p>
                <p>Level 15: Hint coming soon.</p>
                <p>Level 16: Hint coming soon.</p>

                <p><a href="#/start">Back to welcome page</a></p>
            ` : ""}
        `;
    } else {
        document.body.style.backgroundColor = "";

        document.body.innerHTML = `
            <h1>404</h1>
            <p>This page does not exist.</p>
            <p><a href="#/start">Back to welcome page</a></p>
        `;
    }
}

window.addEventListener("hashchange", loadLevel);

loadLevel();
