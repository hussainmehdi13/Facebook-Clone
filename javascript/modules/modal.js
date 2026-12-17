
const Postinput = document.querySelector(".post-input");
const body = document.querySelector("body");
const container = document.querySelector(".container");

function postModal() {

    if (document.querySelector(".post-modal")) return;

    document.body.style.overflow = "hidden";
    
    // Create elements
    const postmodal = document.createElement("div");
    const modalHeader = document.createElement("header");
    const modalMain = document.createElement("main");
    const modalFooter = document.createElement("footer");

    const backBtn = document.createElement("button");
    const backIcon = document.createElement("i");

    const headText = document.createElement("h2");
    const nextBtn = document.createElement("button");

    const modalProfile = document.createElement("div");
    const profileImg = document.createElement("img");
    const profileName = document.createElement("span");
    
    const modalDescription = document.createElement("textarea");

    const postFeature = document.createElement("div");
    const featureBtn = document.createElement("button");
    const featureBtn2 = document.createElement("button");
    const featureBtn3 = document.createElement("button");
    const featureBtn4 = document.createElement("button");

    const featureIcon = document.createElement("i");
    const featureIcon2 = document.createElement("i");
    const featureIcon3 = document.createElement("i");
    const featureIcon4 = document.createElement("i");

    const featureName = document.createElement("span");
    const featureName2 = document.createElement("span");
    const featureName3 = document.createElement("span");
    const featureName4 = document.createElement("span");

    const footerBtn =document.createElement("button");
    const footerBtn2 =document.createElement("button");
    const footerBtn3 =document.createElement("button");

    const btnIcon =document.createElement("i");
    const btnIcon2 =document.createElement("i");
    const btnIcon3 =document.createElement("i");

    const bntSpan = document.createElement("span");
    const bntSpan2 = document.createElement("span");
    const bntSpan3 = document.createElement("span");

    // Add classes
    postmodal.classList.add("post-modal");
    modalHeader.classList.add("modal-header");
    modalMain.classList.add("modal-main");
    modalFooter.classList.add("modal-footer");

    backBtn.classList.add("back-btn");
    backIcon.classList.add("fa-solid", "fa-xmark");
    nextBtn.classList.add("next-btn");

    modalProfile.classList.add("profile");
    profileImg.classList.add("avatar-sm");
    profileName.classList.add("profileName");


    modalDescription.classList.add("modal-description");

    postFeature.classList.add("postFeatures");
    featureBtn.classList.add("featureBtn");
    featureBtn2.classList.add("featureBtn");
    featureBtn3.classList.add("featureBtn");
    featureBtn4.classList.add("featureBtn");

    featureIcon.classList.add("feature-icon", "fa-regular", "fa-images");
    featureIcon2.classList.add("feature-icon", "fa-solid", "fa-film");
    featureIcon3.classList.add("feature-icon", "fa-solid", "fa-video");
    featureIcon4.classList.add("feature-icon", "fa-solid", "fa-palette");

    featureName.classList.add("feature-name");
    featureName2.classList.add("feature-name");
    featureName3.classList.add("feature-name");
    featureName4.classList.add("feature-name");

    footerBtn.classList.add("footerBtn");
    footerBtn2.classList.add("footerBtn");
    footerBtn3.classList.add("footerBtn");

    btnIcon.classList.add("fa-solid", "fa-user-group");
    btnIcon2.classList.add("fa-solid", "fa-video");
    btnIcon3.classList.add("fa-solid", "fa-image");

    bntSpan.classList.add("footerSpan");
    bntSpan2.classList.add("footerSpan");
    bntSpan3.classList.add("footerSpan");

    // Add content
    headText.textContent = "Create post";
    nextBtn.textContent = "Post";

    profileImg.src="assets/image1.jpg";
    profileName.textContent= "Mehdi Barcha";

    modalDescription.placeholder = "What's on your mind?";

    featureName.textContent= "Gallery";
    featureName2.textContent= "Gif";
    featureName3.textContent= "Live";
    featureName4.textContent= "Background";

    bntSpan.textContent="Friends";
    bntSpan2.textContent="Off";
    bntSpan3.textContent="Off";



    // Build header
    backBtn.append(backIcon);
    modalHeader.append(backBtn, headText, nextBtn);

    // Build main
    modalMain.append(modalProfile, modalDescription, postFeature);
    modalProfile.append(profileImg, profileName);
    postFeature.append(featureBtn,featureBtn2,featureBtn3,featureBtn4);
    featureBtn.append(featureIcon,featureName);
    featureBtn2.append(featureIcon2,featureName2);
    featureBtn3.append(featureIcon3,featureName3);
    featureBtn4.append(featureIcon4,featureName4);

    // Build footer
    modalFooter.append(footerBtn,footerBtn2, footerBtn3);
    footerBtn.append(btnIcon,bntSpan);
    footerBtn2.append(btnIcon2,bntSpan2);
    footerBtn3.append(btnIcon3,bntSpan3);

    // Build modal
    postmodal.append(modalHeader, modalMain, modalFooter);

    // Create backdrop
    const backdrop = document.createElement("div");
    backdrop.classList.add("modal-backdrop");

    backdrop.append(postmodal);

    // Close modal
    function closeModal() {
        backdrop.replaceWith(container);
        document.removeEventListener("keydown", handleEscape);
        document.body.style.overflow = "";
    }

    function handleEscape(e) {
        if (e.key === "Escape") {
            closeModal();
        }
    }

    backBtn.addEventListener("click", closeModal);

    backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) {
            closeModal();
        }
    });

    // Disable Post button initially
    nextBtn.disabled = true;

    modalDescription.addEventListener("input", () => {
        nextBtn.disabled = modalDescription.value.trim() === "";
    });

    // Open modal
    container.replaceWith(backdrop);

    document.addEventListener("keydown", handleEscape);

    console.log("Modal created");
}


Postinput.addEventListener("click", postModal);
