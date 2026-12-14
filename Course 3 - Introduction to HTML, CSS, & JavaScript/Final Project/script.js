/**
 * Portfolio JavaScript Interactivity
 * Focuses on recommendations form submission and success popups.
 */

/**
 * Adds a new recommendation to the list dynamically.
 * Triggered by the submit button's onclick handler.
 */
function addRecommendation() {
  // Get recommendation input elements
  const recommendationText = document.getElementById("new_recommendation");
  const recommendationName = document.getElementById("new_recommendation_name");

  // Validate the input message is not empty
  if (recommendationText.value != null && recommendationText.value.trim() !== "") {
    console.log("Adding new recommendation...");

    // Get the container element for recommendations
    const allRecommendations = document.getElementById("all_recommendations");

    // Create a new recommendation container element
    const newRecCard = document.createElement("div");
    newRecCard.setAttribute("class", "recommendation");

    // Format the name, default to "Anonymous" if left blank
    let reviewerName = recommendationName.value.trim();
    if (reviewerName === "") {
      reviewerName = "Anonymous";
    }

    // Populate recommendation card content with quote structure matching original markup
    newRecCard.innerHTML = `
      <p>"${recommendationText.value.trim()}"</p>
      <cite>— ${reviewerName}</cite>
    `;

    // Append new recommendation card to the list
    allRecommendations.appendChild(newRecCard);

    // Reset input fields
    recommendationText.value = "";
    recommendationName.value = "";

    // Show the confirmation popup (Task 9)
    showPopup(true);
  } else {
    alert("Please write a recommendation message before submitting.");
  }
}

/**
 * Toggles the visibility of the confirmation popup overlay.
 * @param {boolean} shouldShow - True to show the popup, false to hide.
 */
function showPopup(shouldShow) {
  const popup = document.getElementById("popup");
  if (shouldShow) {
    popup.classList.add("show");
  } else {
    popup.classList.remove("show");
  }
}
