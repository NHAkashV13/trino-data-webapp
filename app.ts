interface Plan {
    id: string;
    name: string;
    plan_type: string;
    state: string;
}

async function fetchPlans(): Promise<Plan[]> {
    const apiUrl = `http://127.0.0.1:8001/api/plans`;
    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.detail || "Failed to fetch plans.");
        }
        return (await response.json()).data;
    } catch (error) {
        console.error("Error fetching plans:", error);
        alert("Could not fetch plans. Check the console for details.");
        return [];
    }
}

function renderPlans(plans: Plan[]) {
    const plansTableBody = document.querySelector("#plans-table tbody") as HTMLElement;
    plansTableBody.innerHTML = "";

    if (plans.length === 0) {
        plansTableBody.innerHTML = '<tr><td colspan="4" style="text-align:center; padding: 20px;">No plans found.</td></tr>';
    } else {
        plans.forEach(plan => {
            const row = document.createElement("tr");
            row.innerHTML = `<td>${plan.name}</td><td>${plan.plan_type}</td><td>${plan.state}</td><td>${plan.id}</td>`;
            plansTableBody.appendChild(row);
        });
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const fetchButton = document.getElementById("fetch-btn") as HTMLButtonElement;
    const resultsSection = document.getElementById("results-section") as HTMLElement;
    const plansTable = document.getElementById("plans-table") as HTMLElement;
    const loaderContainer = document.getElementById("loader-container") as HTMLElement;

    if (fetchButton) {
        fetchButton.addEventListener("click", async () => {
            fetchButton.disabled = true;
            resultsSection.style.display = "block";
            plansTable.style.display = "none";
            loaderContainer.style.display = "block";
            try {
                const plans = await fetchPlans();
                renderPlans(plans);
            } finally {
                loaderContainer.style.display = "none";
                plansTable.style.display = "";
                fetchButton.disabled = false;
            }
        });
    } else {
        console.error("Critical Error: The 'fetch-btn' was not found.");
    }
});
