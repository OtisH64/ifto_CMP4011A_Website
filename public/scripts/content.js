//-- teams page loading --//

const container = document.getElementById("teamMembersContainer");

if (container != null) {
    document.addEventListener("DOMContentLoaded", () => {
        fetch("data/team.json")
        .then(response => response.json())
        .then(
            responseData => {
                for (member of responseData) {
                    let newTeamMember = document.createElement("article")
                    newTeamMember.classList.add("teamMember")

                    if (member.align == "left") {
                        newTeamMember.classList.add("left")
                    } else if (member.align == "right") {
                        newTeamMember.classList.add("right")
                    }

                    let div = document.createElement("div")
                    newTeamMember.appendChild(div)

                    let image = document.createElement("img")
                    let name = document.createElement("h1")
                    let description = document.createElement("p")

                    div.appendChild(image)
                    div.appendChild(name)
                    div.appendChild(description)

                    image.src = member.img
                    name.innerHTML = member.name
                    description.innerHTML = member.description

                    container.appendChild(newTeamMember)
                }
            }
        )
    })
}