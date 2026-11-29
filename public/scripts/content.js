//-- teams page loading --//

const container = Document.getElementById("teamMembersContainer");

if (container != null) {
    document.addEventListener("DOMContentLoaded", () => {
    fetch("data/team.json")
    .then(response => response.json())
    .then(
        responseData => {

        }
    )
})
}