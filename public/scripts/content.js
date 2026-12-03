//-- navbar --//

function loadNavbar(data) {
    /*
        originally i wanted to create the navbar dynamically.
        im glad i didnt go with that approach
    */

    let title = document.querySelector("#navBar #navTitle");
    let linksContainerDesktop = document.querySelector("#navBar ul");
    let linksContainerMobile = document.querySelector("#navBarFlyout ul");
    let hamburgerIcon = document.querySelector("#navBar img");

    title.innerHTML = "if.to";
    hamburgerIcon.src = "resources/images/hamburgerMenu.svg";

    for (title in data.navigation) {
        let url = data.navigation[title];

        let newButton = document.createElement("li");

        let newLink = document.createElement("a");
        newLink.href = url;
        newLink.innerHTML = title;
        newButton.appendChild(newLink);

        if (data.page == url) {
            newLink.classList.add("navActive");
        };

        let flyoutButton = newButton.cloneNode();
        flyoutButton.classList.add("flyoutNavLink");

        linksContainerDesktop.appendChild(newButton);
        linksContainerMobile.appendChild(flyoutButton);
    };
};

//-- home page --//

function loadHome(data) {
    // video container

    let homePageVideoContainer = document.querySelector("#homePageVideoContainer");

    let video = document.createElement("video");
    video.id = "homePageVideo";
    video.autoplay = true;
    video.loop = true;
    video.muted = true;
    video.innerHTML = "Your browser does not support this file";
    homePageVideoContainer.appendChild(video);

    let vidSource = document.createElement("source");
    vidSource.src = "resources/videos/iftoHeaderVideo.mp4";
    vidSource.type = "video/mp4";
    video.appendChild(vidSource);

    let titleContainer = document.createElement("div");
    titleContainer.id = "videoTitleContainer";
    homePageVideoContainer.appendChild(titleContainer);

    let title = document.createElement("h1");
    title.id = "videoTitle";
    title.innerHTML = "if.to";
    titleContainer.appendChild(title);

    let subtitle = document.createElement("p");
    subtitle.id = "videoSubtitle";
    subtitle.innerHTML = `Investing for<br>Tomorrow's Outcome`;
    titleContainer.appendChild(subtitle);

    let link = document.createElement("a");
    link.href = "goals.html";
    link.id = "videoGoalsLink";
    link.innerHTML = "See Our Goals";
    titleContainer.appendChild(link);
}

//-- teams page --//

function loadTeams(data) {
    // generate title

    let teamImageFigure = document.createElement("figure");
    let teamImage = document.createElement("img");
    let teamTitle = document.createElement("h1");

    let teamImageContainer = document.querySelector("main #teamImageContainer");

    teamImageContainer.appendChild(teamImageFigure);
    teamImageFigure.appendChild(teamImage);

    teamImageContainer.appendChild(teamTitle);

    teamImage.src = "resources/images/groupm2_team_photo.jpeg";
    teamTitle.innerHTML = "Our Team";

    // generate team members

    let container = document.getElementById("teamMembersContainer");

    for (i in data.team) {
        let member = data.team[i];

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

//-- contact page --//

function loadContact(data) {
    // generate title

    let title = document.createElement("h2");
    title.innerHTML = "Contact Us";

    let homeSegment = document.querySelector("main #contactUsHomeSegment");
    let form = document.querySelector("main #contactUsHomeSegment form");
    homeSegment.insertBefore(title, form);

    // generate contact form

    let firstName = document.getElementById("firstNameLabel");
    firstName.innerHTML = "First Name";

    let lastName = document.getElementById("lastNameLabel");
    lastName.innerHTML = "Last Name";

    let email = document.getElementById("emailLabel");
    email.innerHTML = "Email";

    let message = document.getElementById("messageLabel");
    message.innerHTML = "Your Message";

    // load FAQ

    let faqContainer = document.getElementById("FAQsegment");

    let faqTitle = document.createElement("h2");
    faqTitle.innerHTML = "Frequently Asked Questions";
    faqContainer.appendChild(faqTitle);

    for (question in data.faq) {
        let answer = data.faq[question];

        let container = document.createElement("details");
        container.classList.add("FAQbutton");

        let questionElement = document.createElement("summary");
        questionElement.innerHTML = question
        container.appendChild(questionElement);

        let answerElement = document.createElement("p");
        answerElement.innerHTML = answer;
        container.appendChild(answerElement);

        faqContainer.appendChild(container);
    };
};

//-- initial goals page --//

function loadInitialGoals(data) {
    // generate title

    let titleContainer = document.querySelector("#titleContainer");

    let title = document.createElement("h2");
    title.innerHTML = "Our Goals";
    title.id = "title";
    titleContainer.appendChild(title);

    let description = document.createElement("p");
    description.innerHTML = "At if.to, our focus is on 3 of the UN Sustainable Development Goals. Click on a card to read about how we are working towards these goals.";
    description.id = "description";
    titleContainer.appendChild(description);

    // goal buttons

    let bgContainer = document.getElementById("bgContainer");
    let goalContainer = document.getElementById("goalButtonsContainer");

    // learned to use dynamic stylesheets courtesy of Ben Blank on StackOverflow
    // https://stackoverflow.com/a/707580
    let dynamicStyles = document.createElement("style");
    document.head.appendChild(dynamicStyles)

    for (i in data.goals) {
        let goal = data.goals[i];
        let snakeCase = goal.data.url.split(".")[0];

        // create button

        let newGoalButton = document.createElement("li");
        newGoalButton.classList.add("goalButton");
        newGoalButton.id = snakeCase + "Button";
        goalContainer.appendChild(newGoalButton);
        
        let link = document.createElement("a");
        link.href = goal.data.url;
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
        newBgImage.id = snakeCase + "Background";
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
            
        `;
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
    "team.html": [
        {
            "json": ["data/team.json"],
            "loader": loadTeams
        },

        // {
        //     "json": ["data/navigation.json"],
        //     "loader": loadNavbar
        // }
    ],

    "goals.html": [
        {
            "json": ["data/goals.json"],
            "loader": loadInitialGoals
        },

        // {
        //     "json": ["data/navigation.json"],
        //     "loader": loadNavbar
        // }
    ],

    "contact.html": [
        {
            "json": ["data/faq.json"],
            "loader": loadContact
        },

        // {
        //     "json": ["data/navigation.json"],
        //     "loader": loadNavbar
        // }
    ],

    "index.html": [
        {
            "json": [],
            "loader": loadHome
        },

        // {
        //     "json": ["data/navigation.json"],
        //     "loader": loadNavbar
        // }
    ]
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

    for (loaderIndex in pageContent) {
        let loader = pageContent[loaderIndex]

        let pageData = {
            "page": page
        };

        for (dataIndex in loader.json) {
            let data = loader.json[dataIndex];
            let dataId = data.split("/").pop();
            dataId = dataId.split(".")[0];

            let result = await fetch(data)
            .then(response => response.json())
            .then(json => {
                return json
            })

            pageData[dataId] = result
        };

        loader.loader(pageData);
    }
});