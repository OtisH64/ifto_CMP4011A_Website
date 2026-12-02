//-- teams page --//

function loadTeams(data) {
    let container = document.getElementById("teamMembersContainer");

    for (i in data.team) {
        let member = data.team[i]

        let newTeamMember = document.createElement("article");
        newTeamMember.classList.add("teamMember");

        if (member.align == "left") {
            newTeamMember.classList.add("left");
        } else if (member.align == "right") {
            newTeamMember.classList.add("right");
        };

        let div = document.createElement("div");
        newTeamMember.appendChild(div);

        let image = document.createElement("img");
        let name = document.createElement("h1");
        let description = document.createElement("p");

        div.appendChild(image);
        div.appendChild(name);
        div.appendChild(description);

        image.src = member.img;
        name.innerHTML = member.name;
        description.innerHTML = member.description;

        container.appendChild(newTeamMember);
    }
};

//-- initial goals page --//

async function loadInitialGoals(data) {
    let bgContainer = document.getElementById("bgContainer");
    let goalContainer = document.getElementById("goalButtonsContainer");

    // learned to use dynamic stylesheets courtesy of Ben Blank on StackOverflow
    // https://stackoverflow.com/a/707580
    let dynamicStyles = document.createElement("style");
    document.head.appendChild(dynamicStyles)

    console.log(data)

    for (i in data.goals) {
        let goal = data.goals[i]
        let snakeCase = goal.data.url.split(".")[0];

        // create button

        let newGoalButton = document.createElement("li");
        newGoalButton.classList.add("goalButton")
        newGoalButton.id = snakeCase + "Button";
        goalContainer.appendChild(newGoalButton);
        
        let link = document.createElement("a");
        link.href = goal.data.url; // what a naming scheme
        newGoalButton.appendChild(link);

        let image = document.createElement("img");
        image.src = goal.image;
        link.appendChild(image);

        let title = document.createElement("h2");
        title.innerHTML = goal.name;
        newGoalButton.appendChild(title);

        // create background image

        let newBgImage = document.createElement("img");
        newBgImage.classList.add("goalsbg");
        newBgImage.src = goal.backgroundImage;
        newBgImage.id = snakeCase + "Backgroung";
        bgContainer.appendChild(newBgImage);

        // bg fading when hovered (idk if this is allowed)

        dynamicStyles.textContent += `
            #bgContainer #${newBgImage.id} {
                opacity: 0;
                transition: 0.5s;
            }

            :has(#${newGoalButton.id}:hover) #bgContainer #${newBgImage.id} {
                opacity: 1;
            }
            
        `
    };
};

//-- load content --//

/*
    each page gets a list of json files that are fetched
    for it, and a unique method for loading the content.
    it might not be the most efficient but it makes it
    easy to add new pages without loading ALL the json
    files.
*/

let contentList = {
    "team.html": {
        "json": ["data/team.json"],
        "loader": loadTeams
    },

    "goals.html": {
        "json": ["data/goals.json"],
        "loader": loadInitialGoals
    }
};


document.addEventListener("DOMContentLoaded", async () => {
    // getting name of current HTML page courtesy of Daniel Aranda on StackOverflow
    // https://stackoverflow.com/a/16611569
    var path = window.location.pathname;
    var page = path.split("/").pop();

    let pageContent = contentList[page];

    if (!pageContent) {
        return;
    };

    let pageData = {};

    for (dataIndex in pageContent.json) {
        let data = pageContent.json[dataIndex];
        let dataId = data.split("/").pop();
        dataId = dataId.split(".")[0];

        let result = await fetch(data)
        .then(response => response.json())
        .then(json => {
            return json
        })

        pageData[dataId] = result
    };

    pageContent.loader(pageData);
});