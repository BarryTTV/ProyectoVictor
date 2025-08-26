document.addEventListener("DOMContentLoaded", () => {
  console.log("Page loaded!");

  // Default places to show in the gallery
  const places = [
    { image: "./images/nojao.jpeg", title: "Nojao" },
    { image: "./images/tellmemore.jpeg", title: "Si we?" },
    { image: "./images/tinking.jpeg", title: "Tinkin" },
  ];

  // Select elements from the page
  const galleryList = document.querySelector(".places-gallery__list");
  const cardTemplate = document.querySelector("#template-place-card");
  const addPlaceModal = document.getElementById("modal-add-place");
  const editProfileModal = document.getElementById("modal-edit-profile");
  const addPlaceBtn = document.querySelector(".traveler-profile__add-place-btn");
  const profileName = document.querySelector(".traveler-profile__name");
  const profileBio = document.querySelector(".traveler-profile__bio");
  const editProfileBtn = document.querySelector("#button-edit");
  const closeButtons = document.querySelectorAll(".modal__close");

  // Function to create a new card
  function createCard(place) {
    // clone the template
    const cardElement = cardTemplate.content.cloneNode(true);

    // set image and title
    const img = cardElement.querySelector(".place-card__image");
    img.src = place.image;
    img.alt = place.title;
    cardElement.querySelector(".place-card__title").textContent = place.title;

    // like button functionality
    const likeBtn = cardElement.querySelector(".place-card__like-button");
    likeBtn.textContent = "♡";
    likeBtn.addEventListener("click", () => {
      likeBtn.textContent = likeBtn.textContent === "♡" ? "❤️" : "♡";
    });

    // delete button functionality
    cardElement.querySelector(".place-card__delete-button").addEventListener("click", (e) => {
      e.target.closest(".place-card").remove();
    });

    // add the card to the gallery
    galleryList.appendChild(cardElement);
  }

  // Show default cards on page load
  places.forEach(createCard);

  // open add place modal
  addPlaceBtn.addEventListener("click", () => {
    addPlaceModal.classList.add("modal_is-opened");
  });

  // open edit profile modal and fill current values
  editProfileBtn.addEventListener("click", () => {
    editProfileModal.classList.add("modal_is-opened");
    document.getElementById("edit-name").value = profileName.textContent;
    document.getElementById("edit-bio").value = profileBio.textContent;
  });

  // close modals when clicking the close button
  closeButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.target.closest(".modal").classList.remove("modal_is-opened");
    });
  });

  // submit new place form
  addPlaceModal.querySelector("form").addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("place-title").value;
    const image = document.getElementById("place-image-url").value;

    if (title && image) {
      createCard({ title, image });
      e.target.reset();
      addPlaceModal.classList.remove("modal_is-opened");
    }
  });

  // submit edit profile form
  editProfileModal.querySelector("form").addEventListener("submit", (e) => {
    e.preventDefault();
    profileName.textContent = document.getElementById("edit-name").value;
    profileBio.textContent = document.getElementById("edit-bio").value;
    editProfileModal.classList.remove("modal_is-opened");
  });
});
