const likeButton = document.querySelector("#likeBtn");

function handleLike() {
    const isLiked = likeButton.classList.toggle("liked");

    console.log(isLiked ? "Liked" : "Unliked");
}

likeButton.addEventListener("click", handleLike);