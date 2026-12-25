console.log("displayLeaderboard is running");

function displayLeaderboard(memberList) {

    const leaderboardBody = document.getElementById("leaderboard-body");

    // Clear existing rows
    leaderboardBody.innerHTML = "";

    // When no member found 
    if (memberList.length === 0) {

        const row = document.createElement("tr");

        row.innerHTML = `
        <td colspan="5" style="text-align: center; padding: 30px;">
            No members found.
        </td>
    `;

        leaderboardBody.appendChild(row);

        return;
    }

    memberList.forEach((member, index) => {

        // Calculate rank movement
        let movement = "--";
        let movementClass = "";

        if (member.rank !== null && member.previousRank !== null) {

            const difference = member.previousRank - member.rank;

            if (difference > 0) {
                movement = `↑ ${difference}`;
                movementClass = "movement-up";
            }
            else if (difference < 0) {
                movement = `↓ ${Math.abs(difference)}`;
                movementClass = "movement-down";
            }
            else {
                movement = "—";
                movementClass = "movement-same";
            }
        }

        // Create a separate row for each member
        const row = document.createElement("tr");

        row.style.cursor = "pointer";

        // Handle member selection
        row.addEventListener("click", function () {
            showMemberDetails(member);
        });

        row.innerHTML = `
            <td>${member.rank ?? "Unranked"}</td>
            <td>${member.name}</td>
            <td>${member.category}</td>
            <td>${member.rating ?? "Unrated"}</td>
            <td class="${movementClass}">${movement}</td>
        `;

        leaderboardBody.appendChild(row);
    });
}
