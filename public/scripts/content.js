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

    let titleContainer = document.querySelector("#videoTitleContainer");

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

    // intro box

    let introTextContainer = document.querySelector("#homeIntroBoxText");
    let introImageContainer = document.querySelector("#homeIntroBoxImage figure");

    let introTitle = document.createElement("h2");
    introTitle.innerHTML = "A sustainable future starts with us";
    introTextContainer.appendChild(introTitle);

    let introSubtext = document.createElement("p");
    introSubtext.innerHTML = `
        At if.to, we're dedicated to restoring marine ecosystems, 
        helping cities to become more sustainable and progressing 
        in the development of clean energy. 
    `;
    introTextContainer.appendChild(introSubtext);

    let introImage = document.createElement("img");
    introImage.src = "resources/images/sustainability.svg";
    introImage.alt = "An image depicting sustainability";
    introImageContainer.appendChild(introImage);

    // meet the team

    let teamContainer = document.querySelector("#teamBox");
    
    let teamTitle = document.createElement("h2");
    teamTitle.innerHTML = "Meet The Team";
    teamContainer.appendChild(teamTitle);

    let teamImgFigure = document.createElement("figure");
    teamContainer.appendChild(teamImgFigure);

    let teamImg = document.createElement("img");
    teamImg.src = "resources/images/groupm2_team_photo.jpeg";
    teamImg.id = "homeTeamMembersSmallImage";
    teamImg.alt = "an image of the team members behind if.to";
    teamImgFigure.appendChild(teamImg);

    let teamSubtext = document.createElement("p");
    teamSubtext.innerHTML = "Discover more about the members behind if.to's climate movement."
    teamContainer.appendChild(teamSubtext);

    let teamButton = document.createElement("button");
    teamButton.innerHTML = "Our Team ->";
    teamContainer.appendChild(teamButton);

    // about us

    let aboutContainer = document.querySelector("#infoBox");
    
    let aboutTitle = document.createElement("h2");
    aboutTitle.innerHTML = "About Us";
    aboutContainer.appendChild(aboutTitle);

    let aboutImgFigure = document.createElement("figure");
    aboutContainer.appendChild(aboutImgFigure);

    let aboutImg = document.createElement("img");
    aboutImg.src = "resources/images/pexels_turtle_1866808.jpg";
    aboutImg.id = "homeAboutUsSmallImage";
    aboutImg.alt = "An image of a turtle underwater";
    aboutImgFigure.appendChild(aboutImg);

    let aboutSubtext = document.createElement("p");
    aboutSubtext.innerHTML = "Find out more about if.to, including our journey as a non-profit organisation."
    aboutContainer.appendChild(aboutSubtext);

    let aboutButton = document.createElement("button");
    aboutButton.innerHTML = "Read More ->";
    aboutContainer.appendChild(aboutButton);

    // contact us

    let contactContainer = document.querySelector("#contactUsSegment");

    let contactTitle = document.createElement("h2");
    contactTitle.innerHTML = "Contact Us";
    contactContainer.appendChild(contactTitle);

    let contactSubtext1 = document.createElement("p");
    contactSubtext1.innerHTML = "Have a question about if.to and want to get in touch?";
    contactContainer.appendChild(contactSubtext1);

    let contactLink = document.createElement("a");
    contactLink.innerHTML = "Contact Us";
    contactLink.href = "contact.html";
    contactContainer.appendChild(contactLink);

    let contactSubtext2 = document.createElement("p");
    contactSubtext2.innerHTML = "...or email us directly at";
    contactContainer.appendChild(contactSubtext2);

    let contactEmail = document.createElement("p");
    contactEmail.innerHTML = "info@ifto.com";
    contactEmail.id = "contactUsHomeEmail";
    contactContainer.appendChild(contactEmail);

    // FAQs

    let faqsContainer = document.querySelector("#faqsSegment");

    let faqsTitle = document.createElement("h2");
    faqsTitle.innerHTML = "FAQs";
    faqsContainer.appendChild(faqsTitle);

    let faqsSubtext = document.createElement("p");
    faqsSubtext.innerHTML = "See frequently asked questions by other members of the public...";
    faqsContainer.appendChild(faqsSubtext);

    let faqsLink = document.createElement("a");
    faqsLink.innerHTML = "FAQs";
    faqsLink.href = "contact.html#FAQsegment";
    faqsContainer.appendChild(faqsLink);

    // newsletter FINALLY THE LAST STEP YAAAAYY

    let newsletterImgContainer = document.querySelector("#newsletterImage figure");
    let newsletterDetailsContainer = document.querySelector("#newsletterDetails");
    let newsletterForm = document.querySelector("#newsletterHomePageForm");

    let newsletterImg = document.createElement("img");
    newsletterImg.src = "resources/images/sustainable_city_CalvinSeng.png";
    newsletterImg.alt = "An image of a sustainable city";
    newsletterImgContainer.appendChild(newsletterImg);

    let newsletterH3 = document.createElement("h3");
    newsletterH3.innerHTML = `Want to receive updates about current<br>news and events?`;
    newsletterDetailsContainer.insertBefore(newsletterH3, newsletterForm);

    let newsletterH2 = document.createElement("h2");
    newsletterH2.innerHTML = "Sign up for out newsletter!";
    newsletterDetailsContainer.insertBefore(newsletterH2, newsletterForm);

    let newsletterEmail = document.querySelector("#newsletterEmail label");
    newsletterEmail.innerHTML = "Email Address";

    let newsletterFirstName = document.querySelector("#newsletterFirstNameLabel");
    newsletterFirstName.innerHTML = "First Name";

    let newsletterLastName = document.querySelector("#newsletterLastNameLabel");
    newsletterLastName.innerHTML = "Last Name";

    let newsletterAgreementCheck = document.querySelector("#tosAgreement label");
    newsletterAgreementCheck.innerHTML = "I agree to the <a>terms and services agreement</a>"
}

//-- about page --//

function loadAbout(data) {
    // hero container

    let heroImageContainer = document.querySelector("#aboutHeroContainer figure");
    let heroTextContainer = document.querySelector("#aboutHeroText");
    
    let heroImage = document.createElement("img");
    heroImage.src = "resources/images/camylla_battani_aboutUsPage.jpg";
    heroImage.alt = "A group of people placing their hands in the middle";
    heroImageContainer.appendChild(heroImage);

    let heroTitle = document.createElement("h1");
    heroTitle.innerHTML = "About Us";
    heroTextContainer.appendChild(heroTitle);

    let heroSubtext = document.createElement("p");
    heroSubtext.innerHTML = "We're if.to, short for Investing For Tomorrow's Outcome. We're a small team on a big mission: helping people understand, and act on, the challenges facing our oceans, our cities and our energy.";
    heroTextContainer.appendChild(heroSubtext);

    // who we are segment

    let aboutWhoContainer = document.querySelector("#aboutWhoText");
    let aboutWhoImageContainer = document.querySelector("#aboutWhoImage");

    let aboutWhoTitle = document.createElement("h2");
    aboutWhoTitle.innerHTML = "Who we are";
    aboutWhoContainer.appendChild(aboutWhoTitle);

    let aboutWhoParagraph = document.createElement("p");
    aboutWhoParagraph.innerHTML = `
    
        if.to started in 2018, when a group of students in Norwich realised that most people had heard of climate change but had no idea what they could actually do about it. What began as a single beach clean-up on the Norfolk coast has grown into a not-for-profit organisation running events, school workshops and online campaigns across East Anglia.

        <br><br>

        We focus on three of the UN's Sustainable Development Goals: Life Below Water, Sustainable Cities and Clean Energy. We believe they're closely connected, and that small changes made by lots of people can add up to something big.
    
    `;
    aboutWhoContainer.appendChild(aboutWhoParagraph);

    let aboutWhoImage = document.querySelector("img");
    aboutWhoImage.src = "resources/images/zac_wolff_aboutUsPage.jpg";
    aboutWhoImage.alt = "An image of a windfarm";
    aboutWhoImageContainer.appendChild(aboutWhoImage);

    // values

    let valueSection = document.querySelector("#aboutValuesSegment");
    let valuesContainer = document.querySelector("#aboutValuesContainer");

    let valuesTitle = document.createElement("h2");
    valuesTitle.innerHTML = "What drives us";
    valueSection.insertBefore(valuesTitle, valuesContainer);

    for (value in data.values) {
        let explanation = data.values[value];

        let newCard = document.createElement("article");
        newCard.classList.add("aboutValueCard");
        valuesContainer.appendChild(newCard);

        let cardTitle = document.createElement("h3");
        cardTitle.innerHTML = value;
        newCard.appendChild(cardTitle);

        let cardExplanation = document.createElement("p");
        cardExplanation.innerHTML = explanation;
        newCard.appendChild(cardExplanation);
    };

    // join segment

    let joinSegment = document.querySelector("#aboutJoinSegment");
    let joinButtonsContainer = document.querySelector("#aboutJoinButtons");

    let joinTitle = document.createElement("h2");
    joinTitle.innerHTML = "Want to get involved?";
    joinSegment.insertBefore(joinTitle, joinButtonsContainer);

    let joinSubtext = document.createElement("p");
    joinSubtext.innerHTML = "Whether you'd like to volunteer at an event, bring a workshop to your school or just ask us a question, we'd love to hear from you.";
    joinSegment.insertBefore(joinSubtext, joinButtonsContainer);

    let contactButton = document.createElement("a");
    contactButton.innerHTML = "Contact Us";
    contactButton.href = "contact.html";
    contactButton.classList.add("aboutJoinLink");
    contactButton.classList.add("aboutJoinLinkOutline");
    joinButtonsContainer.appendChild(contactButton);

    let teamButton = document.createElement("a");
    teamButton.innerHTML = "Meet the Team";
    teamButton.href = "team.html";
    teamButton.classList.add("aboutJoinLink");
    teamButton.classList.add("aboutJoinLinkOutline");
    joinButtonsContainer.appendChild(teamButton);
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

//-- sitemap --//

function loadSitemap(data) {
    console.log("what");

    let sitemapContainer = document.querySelector("#sitemapMain");

    let sitemapTitle = document.createElement("h1");
    sitemapTitle.innerHTML = "Sitemap";
    sitemapContainer.appendChild(sitemapTitle);

    function iterate(list, parent) {
        let linkContainer = document.createElement("ul");
        parent.appendChild(linkContainer);

        for (pageName in list) {
            let pageData = list[pageName];

            if (!pageData.onSitemap) {
                continue;
            };

            let newItem = document.createElement("li");
            linkContainer.appendChild(newItem);

            let pageLink = document.createElement("a");
            pageLink.innerHTML = pageName;
            pageLink.href = pageData.url;
            newItem.appendChild(pageLink);

            if (pageData.subpages) {
                iterate(pageData.subpages, newItem);
            };
        }
    };

    iterate(data.navigation, sitemapContainer);
}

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

//-- goals header --//

function loadGoalsHeader(data) {
    for (index in data.goals) {
        let pageData = data.goals[index];

        if (pageData.data.url == data.page) {
            let heroImageContainer = document.querySelector("#specificGoalMainImageContainer figure");
            let titleContainer = document.querySelector("#specificGoalMainContainer");
            let textContainer = document.querySelector("#specificGoalMainTextContainer");

            let heroImage = document.createElement("img");
            heroImage.src = pageData.data.heroImage;
            heroImageContainer.appendChild(heroImage);

            let header

            continue;
        };
    };
}

//-- clean energy page --//

function loadCleanEnergy(data) {
    
}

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
    ],

    "about.html": [
        {
            "json": ["data/values.json"],
            "loader": loadAbout
        },

        // {
        //     "json": ["data/navigation.json"],
        //     "loader": loadNavbar
        // }
    ],

    "sitemap.html": [
        {
            "json": ["data/navigation.json"],
            "loader": loadSitemap
        },

        // {
        //     "json": ["data/navigation.json"],
        //     "loader": loadNavbar
        // }
    ],

    "cleanEnergy.html": [
        {
            "json": [],
            "loader": loadCleanEnergy
        }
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