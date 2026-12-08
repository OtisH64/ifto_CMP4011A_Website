// --- Nav Bar --- 
async function loadNavbarContent() {
    const response = await fetch("data/navbar.json");

    if(!response.ok){
        throw new Error ("Error: could not load JSON");
    }

    const data = await response.json();

    
    const navbar = document.querySelector("#navBar");
    navbar.querySelector("#navTitle").textContent = data.navContent.title;
    navbar.querySelector("li a").textContent = data.navContent.homeLinkLabel;
    navbar.querySelector("li a").href = data.navContent.homeLinkHref;
    navbar.querySelector("li:nth-of-type(2) a").textContent = data.navContent.teamLinkLabel;
    navbar.querySelector("li:nth-of-type(2) a").href = data.navContent.teamLinkHref;
    navbar.querySelector("li:nth-of-type(3) a").textContent = data.navContent.aboutUsLinkLabel;
    navbar.querySelector("li:nth-of-type(3) a").href = data.navContent.aboutUsLinkHref;
    navbar.querySelector("li:nth-of-type(4) a").textContent = data.navContent.goalsLinkLabel;
    navbar.querySelector("li:nth-of-type(4) a").href = data.navContent.goalsLinkHref;
    navbar.querySelector("li:nth-of-type(5) a").textContent = data.navContent.contactLinkLabel;
    navbar.querySelector("li:nth-of-type(5) a").href = data.navContent.contactLinkHref;


    navbar.querySelector("#hamburger").src = data.navContent.hamburgerSrc;

    const navbarFlyout = document.querySelector("#navBarFlyout");
    navbarFlyout.querySelector("li a").textContent = data.navContent.homeLinkLabel;
    navbarFlyout.querySelector("li a").href = data.navContent.homeLinkHref;
    navbarFlyout.querySelector("li:nth-of-type(2) a").textContent = data.navContent.teamLinkLabel;
    navbarFlyout.querySelector("li:nth-of-type(2) a").href = data.navContent.teamLinkHref;
    navbarFlyout.querySelector("li:nth-of-type(3) a").textContent = data.navContent.aboutUsLinkLabel;
    navbarFlyout.querySelector("li:nth-of-type(3) a").href = data.navContent.aboutUsLinkHref;
    navbarFlyout.querySelector("li:nth-of-type(4) a").textContent = data.navContent.goalsLinkLabel;
    navbarFlyout.querySelector("li:nth-of-type(4) a").href = data.navContent.goalsLinkHref;
    navbarFlyout.querySelector("li:nth-of-type(5) a").textContent = data.navContent.contactLinkLabel;
    navbarFlyout.querySelector("li:nth-of-type(5) a").href = data.navContent.contactLinkHref;




}


// --- Footer ---

async function loadFooterContent() {
    const response = await fetch("data/footer.json");

    if(!response.ok){
        throw new Error ("Error: could not load JSON");
    }

    const data = await response.json();


    //Footer surrounding info
    const footerSegment = document.querySelector("footer");
    footerSegment.querySelector("#footerTitle").textContent = data.footerInfo.title;
    const ueaLogo = footerSegment.querySelector("figure img");
    ueaLogo.src = data.footerInfo.imageSrc;
    ueaLogo.alt = data.footerInfo.imageAlt;
    footerSegment.querySelector("#footerCopyright").textContent = data.footerInfo.copyright;


    //Loading links

    const allFooterLinkSegments = footerSegment.querySelectorAll(".footerSection");
    let index = 0;
    for (const item of data.footerLinks){
        if (index == 4)
        {
            break;
        }
        const footerLinkSection = allFooterLinkSegments[index];
        footerLinkSection.querySelector("p").textContent = item.title;

        const footerLinks = footerLinkSection.querySelectorAll("ul li a");
        let linkIndex = 0;
        for (const linkItem of item.links){
            const footerLink = footerLinks[linkIndex];
            if(!footerLink)
            {
                break;
            }
            footerLink.textContent = linkItem.linkLabel;
            footerLink.href = linkItem.linkHref;

            linkIndex++;
        }
        

        index++;
    }



}



// --- Home Page ---

async function loadHomePageContent() {
    const response = await fetch("data/index.json");

    if(!response.ok){
        throw new Error ("Error: could not load JSON");
    }

    const data = await response.json();

    //Page metadata
    document.title = data.meta.title;


    //Hero Element
    const heroVideo = document.getElementById("homePageVideo");
    const heroVideoSource = heroVideo.querySelector("source");
    heroVideoSource.src = data.hero.videoSrc;
    heroVideo.load();
    document.getElementById("videoTitle").textContent = data.hero.title;
    document.getElementById("videoSubtitle").textContent = data.hero.subtitle;
    const heroGoalsLink = document.querySelector("#videoTitleContainer a");
    heroGoalsLink.textContent = data.hero.goalsLinkLabel;
    heroGoalsLink.href = data.hero.goalsLinkSrc;
    
    //Intro Card
    document.querySelector("#homeIntroBox #homeIntroBoxText h2").textContent = data.intro.title;
    document.querySelector("#homeIntroBox #homeIntroBoxText p").textContent = data.intro.text;
    document.querySelector("#homeIntroBox figure img").src = data.intro.imageSrc;
    document.querySelector("#homeIntroBox figure img").alt = data.intro.imageAlt;


    //Sub-link Cards:
    const allLinkCards = document.querySelectorAll(".homeBoxSmall");
    let index = 0;
    for (const item of data.linkCards){
        if (index == 2)
        {
            break;
        }
        const card = allLinkCards[index];

        const cardImage = card.querySelector("img");
        const cardLink = card.querySelector("a");

        card.querySelector("h2").textContent = item.title;
        cardImage.src = item.imageSrc;
        cardImage.alt = item.imageAlt;
        card.querySelector("p").textContent = item.text;
        cardLink.textContent = item.linkLabel;
        cardLink.href = item.linkHref;

        index++;
    }


    //Contact & FAQs
    const section = document.querySelector("#contactUsFAQHomeSegment");
    const contactArticle = section.querySelector("#contactUsSegment");
    contactArticle.querySelector("h2").textContent = data.homeContact.title;
    contactArticle.querySelector("p").textContent = data.homeContact.text;
    const contactLink = contactArticle.querySelector("a");
    contactLink.textContent = data.homeContact.linkLabel;
    contactLink.href = data.homeContact.linkHref;
    contactArticle.querySelector("p:nth-of-type(2)").textContent = data.homeContact.subText;
    contactArticle.querySelector("p:nth-of-type(3)").textContent = data.homeContact.subEmail;

    const faqArticle = section.querySelector("#faqSegment");
    faqArticle.querySelector("h2").textContent = data.homeFAQ.title;
    faqArticle.querySelector("p").textContent = data.homeFAQ.text;
    const faqLink = faqArticle.querySelector("a");
    faqLink.textContent = data.homeFAQ.linkLabel;
    faqLink.href = data.homeFAQ.linkHref;


    //Newsletter Sign Up
    const newsletterSegment = document.querySelector("#newsletterHomeSegment");
    const newsletterImage = newsletterSegment.querySelector("#newsletterImage figure img");
    newsletterImage.src = data.newsletter.imageSrc;
    newsletterImage.alt = data.newsletter.imageAlt;
    newsletterSegment.querySelector("#newsletterDetails h3").textContent = data.newsletter.superTitle;
    newsletterSegment.querySelector("#newsletterDetails h2").textContent = data.newsletter.title;

    const newsletterForm = newsletterSegment.querySelector("#newsletterHomePageForm");
    newsletterForm.querySelector("#newsletterEmail label").textContent = data.newsletter.emailLabel;
    newsletterForm.querySelector("#newsletterName .newsletterNameSegment label").textContent = data.newsletter.firstNameLabel;
    newsletterForm.querySelector("#newsletterName .newsletterNameSegment:nth-of-type(2) label").textContent = data.newsletter.lastNameLabel;
    newsletterForm.querySelector("#newsletterSubmit").value = data.newsletter.buttonLabel;
    newsletterForm.querySelector("#tosAgreement label").textContent = data.newsletter.tosLabel;
    newsletterForm.querySelector("#tosAgreement a").textContent = data.newsletter.tosLabelLink;
}



// --- About US Page ---

async function loadAboutUsPageContent() {
    const response = await fetch("data/about.json");
    if(!response.ok){
        throw new Error ("Error: could not load JSON");
    }
    const data = await response.json();

    //Page metadata
    document.title = data.meta.title;


    //Hero Element
    const heroContainer = document.getElementById("aboutHeroContainer");
    const heroImage = heroContainer.querySelector("figure img");
    heroImage.src = data.hero.imageSrc;
    heroImage.alt = data.hero.imageAlt;
    heroContainer.querySelector("#aboutHeroText h1").textContent = data.hero.title;
    heroContainer.querySelector("#aboutHeroText p").textContent = data.hero.text;


    //About Us Intro
    const aboutUsIntroSegment = document.getElementById("aboutWhoSegment");
    aboutUsIntroSegment.querySelector("#aboutWhoText h2").textContent = data.aboutIntro.title;
    aboutUsIntroSegment.querySelector("#aboutWhoText p").textContent = data.aboutIntro.textPara1;
    aboutUsIntroSegment.querySelector("#aboutWhoText p:nth-of-type(2)").textContent = data.aboutIntro.textPara2;
    const aboutUsIntroImage = aboutUsIntroSegment.querySelector("figure img");
    aboutUsIntroImage.src = data.aboutIntro.imageSrc;
    aboutUsIntroImage.alt = data.aboutIntro.imageAlt;


    //What drives us Segment
    document.querySelector("#aboutValuesSegment h2").textContent = data.backgroundInfoTitle.title;

    const allValueCards = document.querySelectorAll(".aboutValueCard");
    let index = 0;
    for (const item of data.backgroundInfoCards){
        if (index == 3)
        {
            break;
        }
        const card = allValueCards[index];
        card.querySelector("h3").textContent = item.title;
        card.querySelector("p").textContent = item.text;
        index++;
    }


    //Get Involved Segment
    const getInvolvedSegment = document.getElementById("aboutJoinSegment");
    getInvolvedSegment.querySelector("h2").textContent = data.getInvolved.title;
    getInvolvedSegment.querySelector("p").textContent = data.getInvolved.text;
    const aboutContactLink = getInvolvedSegment.querySelector("#aboutJoinButtons a");
    aboutContactLink.textContent = data.getInvolved.contactLinkLabel;
    aboutContactLink.href = data.getInvolved.contactLinkHref;
    const aboutTeamLink = getInvolvedSegment.querySelector("#aboutJoinButtons a:nth-of-type(2)");
    aboutTeamLink.textContent = data.getInvolved.teamLinkLabel;
    aboutTeamLink.href = data.getInvolved.teamLinkLabel;
}



// --- Team Page ---

async function loadTeamPageContent() {
    const response = await fetch("data/team.json");
    if(!response.ok){
        throw new Error ("Error: could not load JSON")
    }
    const data = await response.json();

    //Page metadata
    document.title = data.meta.title;


    //Hero Elemment
    const heroContainer = document.querySelector("#teamImageContainer");
    const heroImage = heroContainer.querySelector("#teamImageContainer figure img");
    heroImage.src = data.hero.imageSrc;
    heroImage.alt = data.hero.imageAlt;
    heroContainer.querySelector("h1").textContent = data.hero.title;


    //Team Member Entries

    const teamMemberSection = document.querySelector("#teamMembersContainer");

    const allTeamMemberEntries = teamMemberSection.querySelectorAll(".teamMember");
    let index = 0;
    for (const item of data.members){
        if (index == 4)
        {
            break;
        }
        const teamMember = allTeamMemberEntries[index];
        teamMember.querySelector("h2").textContent = item.name;
        teamMember.querySelector("p").textContent = item.description;
        teamMember.querySelector("img").src = item.imageSrc;
        teamMember.querySelector("img").alt = item.imageAlt;

        index++;
    }

}



// --- Contact Us Page ---

async function loadContactPageContent() {
    const response = await fetch("data/contact.json");
    if(!response.ok){
        throw new Error ("Error: could not load JSON");
    }
    const data = await response.json();

    //Page metadata
    document.title = data.meta.title;


    //Contact Form
    document.querySelector("#contactUsHomeSegment h2").textContent = data.contactForm.title;
    const contactForm = document.querySelector("#contactUsHomeSegment #contactForm");
    contactForm.querySelector(".contactInputElement label").textContent = data.contactForm.firstname;
    contactForm.querySelector(".contactInputElement:nth-of-type(2) label").textContent = data.contactForm.lastname;
    contactForm.querySelector(".contactInputElement:nth-of-type(3) label").textContent = data.contactForm.emailAddress;
    contactForm.querySelector(".contactInputElement:nth-of-type(4) label").textContent = data.contactForm.message;
    contactForm.querySelector(".contactSubmit").value = data.contactForm.buttonLabel;
    
    
    //FAQ Segement
    document.querySelector("#FAQsegment h2").textContent = data.FAQsTitle.title;

    const allFAQSummaries = document.querySelectorAll(".FAQbutton");
    let index = 0;
    for (const item of data.FAQsInfo){
        if (index == 3)
        {
            break;
        }
        const summaryCard = allFAQSummaries[index];
        summaryCard.querySelector("summary").textContent = item.summary;
        summaryCard.querySelector("p").textContent = item.text;
        index++;
    }

}



// --- Initial Goals Page ---

async function loadInitialGoalsPageContent() {
    const response = await fetch("data/goals.json");
    if(!response.ok){
        throw new Error ("Error: could not load JSON")
    }
    const data = await response.json();

    //Page metadata
    document.title = data.meta.title;


    //Header Element
    const headerContainer = document.querySelector("#container #titleContainer");
    headerContainer.querySelector("h2").textContent = data.header.title;
    headerContainer.querySelector("p").textContent = data.header.text;


    //Goal Image Links
    const allGoalLinks = document.querySelectorAll(".goalButton");
    let index = 0;
    for (const item of data.goals){
        if (index == 3)
        {
            break;
        }
        const goalCard = allGoalLinks[index];
        goalCard.querySelector("a").href = item.imageHref;
        goalCard.querySelector("img").src = item.imageSrc;
        goalCard.querySelector("img").alt = item.imageAlt;
        goalCard.querySelector("h2").textContent = item.title;

        index++;
    }
}



// --- Sustainable Cities Goals Page ---

async function loadSustainbleCitiesPageContent() {
    const response = await fetch("data/sustainbleCities.json");
    if(!response.ok){
        throw new Error ("Error: could not load JSON")
    }
    const data = await response.json();

    //Page metadata
    document.title = data.meta.title;


    //Hero Elemment
    const heroImage = document.querySelector(".specificGoalMainImageContainer figure img");
    heroImage.src = data.hero.imageSrc;
    heroImage.alt = data.hero.imageAlt;
    document.querySelector(".specificGoalMainImageContainer .specificGoalMainContainer h1").textContent = data.hero.title;
    document.querySelector(".specificGoalMainImageContainer .specificGoalMainContainer .specificGoalMainTextContainer p").textContent = data.hero.text;


    //Main Header Intro
    document.querySelector(".specificGoalPageContent #sustainableCitiesAidDescription h2").textContent = data.intro.title;
    document.querySelector(".specificGoalPageContent #sustainableCitiesAidDescription p").textContent = data.intro.text;


    //Impact Segment
    const impactSegment = document.querySelector("#sustainableCitiesImpact");
    impactSegment.querySelector("article h2").textContent = data.impact.superTitle;
    impactSegment.querySelector("article h3").textContent = data.impact.title;

    const allImpactStats = document.querySelectorAll(".impactStats");
    let index = 0;
    for (const item of data.impactStats){
        if (index == 2)
        {
            break;
        }
        const impactStat = allImpactStats[index];
        impactStat.querySelector("h4").textContent = item.value;
        impactStat.querySelector("p").textContent = item.text;
        index++;
    }
    impactSegment.querySelector("#impactStatsContainerLower h4").textContent = data.impactLowerStat.value;
    impactSegment.querySelector("#impactStatsContainerLower p").textContent = data.impactLowerStat.text;

    impactSegment.querySelector("figure img").src = data.impact.imageSrc;
    impactSegment.querySelector("figure img").alt = data.impact.imageAlt;


    //Timeline Segment
    const timelineSection = document.getElementById("sustainableCitiesTimeline");
    timelineSection.querySelector("h2").textContent = data.timelineHeader.title;
    timelineSection.querySelector("h3").textContent = data.timelineHeader.subTitle;

    const allTimelineCards = document.querySelectorAll(".timelineInfo .timelineCard");
    let indexTimeline = 0;
    for (const item of data.timelineCards){
        if (indexTimeline == 5)
        {
            break;
        }
        const timelineCard = allTimelineCards[indexTimeline];
        timelineCard.querySelector("h4").textContent = item.year;
        timelineCard.querySelector("h5").textContent = item.title;
        timelineCard.querySelector("p").textContent = item.description;
        const timelineCardImg = timelineCard.querySelector("img");
        timelineCardImg.src = item.imageSrc;
        timelineCardImg.alt = item.imageAlt;

        indexTimeline++;
    }


    //Contact Segment
    const contactSection = document.getElementById("sustainableCitiesContact");
    const contactImage = contactSection.querySelector("#sustainableCitiesContactImage figure img");
    contactImage.src = data.contact.imageSrc;
    contactImage.alt = data.contact.imageAlt;
    contactSection.querySelector("#sustainableCitiesContactContainer h2").textContent = data.contact.title;
    contactSection.querySelector("#sustainableCitiesContactContainer p").textContent = data.contact.text;
    contactSection.querySelector("#sustainableCitiesContactContainer a").textContent = data.contact.linkLabel;
    contactSection.querySelector("#sustainableCitiesContactContainer a").href = data.contact.linkHref;
}



// --- Life Below Water Goals Page ---

async function loadLifeBelowWaterPageContent() {
    const response = await fetch("data/lifeBelowWater.json");
    if(!response.ok){
        throw new Error ("Error: could not load JSON")
    }
    const data = await response.json();

    //Page metadata
    document.title = data.meta.title;


    //Hero Elemment
    const heroImage = document.querySelector(".specificGoalMainImageContainer figure img");
    heroImage.src = data.hero.imageSrc;
    heroImage.alt = data.hero.imageAlt;
    document.querySelector(".specificGoalMainImageContainer .specificGoalMainContainer h1").textContent = data.hero.title;
    document.querySelector(".specificGoalMainImageContainer .specificGoalMainContainer .specificGoalMainTextContainer p").textContent = data.hero.text;


    //Statistics
    const statsSegment = document.getElementById("lifeStatsSegment");
    statsSegment.querySelector("h2").textContent = data.intro.title;

    const allStatCards = statsSegment.querySelectorAll(".lifeStatCard");
    let index = 0;
    for (const item of data.statistics){
        if (index == 4)
        {
            break;
        }
        const statCard = allStatCards[index];
        statCard.querySelector("h3").textContent = item.value;
        statCard.querySelector("p").textContent = item.text;
        index++;
    }


    //Ocean Threats Segment
    const threatsSegment = document.querySelector("#lifeThreatsSegment");
    threatsSegment.querySelector("h2").textContent = data.threatsTitle.title;

    const allThreatArticles = threatsSegment.querySelectorAll(".lifeThreatRow");
    let indexThreat = 0;
    for (const item of data.threats){
        if (indexThreat == 3)
        {
            break;
        }
        const threatArticle = allThreatArticles[indexThreat];
        threatArticle.querySelector("img").src = item.imageSrc;
        threatArticle.querySelector("img").alt = item.imageAlt;
        threatArticle.querySelector("h3").textContent = item.subtitle;
        threatArticle.querySelector("p").textContent = item.description;
        indexThreat++;
    }


    //Targets Section
    const targetsSegment = document.querySelector("#lifeTargetsSegment");
    targetsSegment.querySelector("h2").textContent = data.targetsTitle.title;

    const allTargetGoals = targetsSegment.querySelectorAll(".lifeTargetCard");
    let indexTargets = 0;
    for (const item of data.targets){
        if (indexTargets == 10)
        {
            break;
        }
        const targetGoal = allTargetGoals[indexTargets];
        targetGoal.querySelector("summary").textContent = item.summary;
        targetGoal.querySelector("p").textContent = item.description;
        indexTargets++;
    }


    //Progression Timeline 
    const progressSegment = document.querySelector("#lifeProgressSegment");
    progressSegment.querySelector("h2").textContent = data.progressTitle.title;

    const allTimelineEntries = progressSegment.querySelectorAll(".lifeTimelineEntry");
    let indexTimeline = 0;
    for (const item of data.progress){
        if (indexTimeline == 4)
        {
            break;
        }
        const timelineEntry = allTimelineEntries[indexTimeline];
        timelineEntry.querySelector("h3").textContent = item.year;
        timelineEntry.querySelector("p").textContent = item.information;
        indexTimeline++;
    }
}



// --- Clean Energy Goals Page ---

async function loadCleanEnergyPageContent() {
    const response = await fetch("data/cleanEnergy.json");
    if(!response.ok){
        throw new Error ("Error: could not load JSON")
    }
    const data = await response.json();

    //Page metadata
    document.title = data.meta.title;


    //Hero Elemment
    const heroImage = document.querySelector(".specificGoalMainImageContainer figure img");
    heroImage.src = data.hero.imageSrc;
    heroImage.alt = data.hero.imageAlt;
    document.querySelector(".specificGoalMainImageContainer .specificGoalMainContainer h1").textContent = data.hero.title;
    document.querySelector(".specificGoalMainImageContainer .specificGoalMainContainer .specificGoalMainTextContainer p").textContent = data.hero.text;


    //Targets Segment
    const targetsSection = document.querySelector(".EnergyTargets");
    targetsSection.querySelector("h3").textContent = data.targetsTitle.title;

    const allTargetArticles = targetsSection.querySelectorAll(".EnergyGoal");
    let index = 0;
    for (const item of data.targets){
        if (index == 5)
        {
            break;
        }
        const targetGoal = allTargetArticles[index];
        targetGoal.querySelector("h4").textContent = item.subTitle;
        targetGoal.querySelector("p").textContent = item.information;
        index++;
    }


    //Energy Statistics Segment
    const energyStatsSection  = document.querySelector("#EnergyStats");
    energyStatsSection.querySelector("h3").textContent = data.energyStatsTitle.title;

    const allEnergyStatArticles = energyStatsSection.querySelectorAll(".EnergyStatComponent");
    let indexStats = 0;
    for (const item of data.energyStats){
        if (indexStats == 3)
        {
            break;
        }
        const energyStat = allEnergyStatArticles[indexStats];
        energyStat.querySelector("h4").textContent = item.subTitle;
        energyStat.querySelector("p").textContent = item.information;
        indexStats++;
    }


    //Clean Energy Future Section
    const futureEnergySection  = document.querySelector("#EnergyFuture");
    futureEnergySection.querySelector("h3").textContent = data.futureEnergyHeader.title;
    futureEnergySection.querySelector("#EnergyFutureIntroduction").textContent = data.futureEnergyHeader.subTitle;

    const allEnergyFutureArticles = futureEnergySection.querySelectorAll(".EnergyFutureComponent");
    let indexFuture = 0;
    for (const item of data.futureEnergyEntries){
        if (indexFuture == 3)
        {
            break;
        }
        const futureEntry = allEnergyFutureArticles[indexFuture];
        futureEntry.querySelector("p").textContent = item.text;
        futureEntry.querySelector("img").src = item.imageSrc;
        futureEntry.querySelector("img").alt = item.imageAlt;

        indexFuture++;
    }
}


// --- Sitemap Page ---

async function loadSitemapPageContent() {
    const response = await fetch("data/sitemap.json");
    if(!response.ok){
        throw new Error ("Error: could not load JSON")
    }
    const data = await response.json();

    //Page metadata
    document.title = data.meta.title;

    //Sitemap List
    document.querySelector("#sitemapMain h1").textContent = data.sitemap.title;

    const allSitemapLinks = document.querySelectorAll("#sitemapMain li");
    let index = 0;
    for (const item of data.sitemapContent){
        if (index == 8)
        {
            break;
        }
        const sitemapLink = allSitemapLinks[index];
        sitemapLink.querySelector("a").textContent = item.linkLabel;
        sitemapLink.querySelector("a").href = item.linkHref;

        index++;
    }

}






loadNavbarContent();

const userCurrentPage = window.location.pathname;

if(userCurrentPage === "/") {
    loadHomePageContent();
}
else if(userCurrentPage === "/about") {
    loadAboutUsPageContent();
}
else if(userCurrentPage == "/team") {
    loadTeamPageContent();
}
else if(userCurrentPage == "/contact") {
    loadContactPageContent();
}
else if(userCurrentPage == "/goals") {
    loadInitialGoalsPageContent();
}
else if(userCurrentPage == "/sustainableCities") {
    loadSustainbleCitiesPageContent();
}
else if(userCurrentPage == "/lifeBelowWater") {
    loadLifeBelowWaterPageContent();
}
else if (userCurrentPage == "/cleanEnergy") {
    loadCleanEnergyPageContent();
}
else if (userCurrentPage == "/sitemap") {
    loadSitemapPageContent();
}

loadFooterContent();