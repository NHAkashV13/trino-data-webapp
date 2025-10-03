"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
function fetchPlans() {
    return __awaiter(this, void 0, void 0, function* () {
        const apiUrl = `http://127.0.0.1:8001/api/plans`;
        try {
            const response = yield fetch(apiUrl);
            if (!response.ok) {
                const errorData = yield response.json();
                throw new Error(errorData.detail || "Failed to fetch plans.");
            }
            return (yield response.json()).data;
        }
        catch (error) {
            console.error("Error fetching plans:", error);
            alert("Could not fetch plans. Check the console for details.");
            return [];
        }
    });
}
function renderPlans(plans) {
    const plansTableBody = document.querySelector("#plans-table tbody");
    plansTableBody.innerHTML = "";
    if (plans.length === 0) {
        plansTableBody.innerHTML = '<tr><td colspan="4" style="text-align:center; padding: 20px;">No plans found.</td></tr>';
    }
    else {
        plans.forEach(plan => {
            const row = document.createElement("tr");
            row.innerHTML = `<td>${plan.name}</td><td>${plan.plan_type}</td><td>${plan.state}</td><td>${plan.id}</td>`;
            plansTableBody.appendChild(row);
        });
    }
}
document.addEventListener("DOMContentLoaded", () => {
    const fetchButton = document.getElementById("fetch-btn");
    const resultsSection = document.getElementById("results-section");
    const plansTable = document.getElementById("plans-table");
    const loaderContainer = document.getElementById("loader-container");
    if (fetchButton) {
        fetchButton.addEventListener("click", () => __awaiter(void 0, void 0, void 0, function* () {
            fetchButton.disabled = true;
            resultsSection.style.display = "block";
            plansTable.style.display = "none";
            loaderContainer.style.display = "block";
            try {
                const plans = yield fetchPlans();
                renderPlans(plans);
            }
            finally {
                loaderContainer.style.display = "none";
                plansTable.style.display = "";
                fetchButton.disabled = false;
            }
        }));
    }
    else {
        console.error("Critical Error: The 'fetch-btn' was not found.");
    }
});
