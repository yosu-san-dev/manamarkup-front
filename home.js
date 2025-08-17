import { PanelOpenBtn, PanelCloseBtn, PanelClickOut, MenuBtn, MenuClickOut } from "./functions.js";

/* ============================
   Side Panel Section
============================ */

const openBtn = document.getElementById("open-btn");
const closeBtn = document.getElementById("close-btn");
const panel = document.getElementById("slide-panel");
const overlay = document.getElementById("overlay");

PanelOpenBtn(panel, overlay, openBtn);
PanelCloseBtn(panel, overlay, closeBtn);
PanelClickOut(panel, overlay, openBtn);

/* ============================
   Language Button Section
============================ */

const langBtn = document.getElementById("lang-btn");
const langMenu = document.getElementById("lang-menu");

MenuBtn(langBtn, langMenu);
MenuClickOut(langBtn, langMenu);

/* ============================
   Profile Button Section
============================ */

const profileOpt = document.getElementById("sign-out-btn");
const signInBtn = document.getElementById("sign-in-btn");
const signUpBtn = document.getElementById("sign-up-btn");
const userSignedIn = true;

SignCheck(profileOpt, signInBtn, signUpBtn, userSignedIn);

/* ------------------------------ */

const calcIndex = 24; // the amount of posts neede for the calculation 

/* ============================
   Calculator Section
============================ */

document.getElementById("btn-1").addEventListener("click", async () => {
    const username = document.getElementById("text-input-1").value.trim();

    try {
        if (!username) {
            const error = new Error("The Username Is Not Entered");
            error.status = 409;
            throw error;
        }

        const token = "4c92481835a94a4987c11081685209b6bf0821efbd7";
        const encodedURL = encodeURIComponent(`https://i.instagram.com/api/v1/users/web_profile_info/?username=${username}`);
        const apiURL = `https://api.scrape.do/?token=${token}&url=${encodedURL}&super=true`;

        const btnText = document.getElementById("btn-1-text");
        btnText.textContent = "Loading...";

        const response = await fetch(apiURL);

        if (!response.ok) {
            const error = new Error("Failed to fetch data.");
            error.status = response.status;
            btnText.textContent = "Check";
            throw error;
        }

        const data = await response.json();
        const user = data?.data?.user;
        if (!user) {
            const error = new Error("Invalid username or private account.");
            error.status = 409;
            btnText.textContent = "Check";
            throw error;
        }

        const avatarURL = user.profile_pic_url;
        const followers = user.edge_followed_by.count;
        const following = user.edge_follow.count;
        const postsNum = user.edge_owner_to_timeline_media.count;
        const name = user.full_name || user.username;
        const posts = user.edge_owner_to_timeline_media.edges.slice(0, calcIndex);

        if (posts.length === 0) {
            const error = new Error("No posts found");
            error.status = 404;
            btnText.textContent = "Check";
            throw error;
        }

        let totalLikes = 0;
        let totalComments = 0;

        posts.forEach(post => {
            const node = post.node;
            totalLikes += node.edge_liked_by.count;
            totalComments += node.edge_media_to_comment.count;
        });

        const avgLikes = totalLikes / posts.length;
        const avgComments = totalComments / posts.length;
        const engagementRate = ((totalLikes + totalComments) / (followers * posts.length)) * 100;

        // Format numbers (K, M)
        const formatNum = (num) => {
            if (num >= 1_000_000) return (num / 1_000_000).toFixed(1) + "M";
            if (num >= 1_000) return (num / 1_000).toFixed(1) + "K";
            return Math.floor(num);
        };

        // Update DOM elements with fetched and calculated data
        document.getElementById("followers").textContent = formatNum(followers);
        document.getElementById("following").textContent = formatNum(following);
        document.getElementById("posts-num").textContent = postsNum;
        document.getElementById("name").textContent = name;
        document.getElementById("username").textContent = username;
        document.getElementById("avg-likes").textContent = formatNum(avgLikes);
        document.getElementById("avg-comments").textContent = formatNum(avgComments);
        document.getElementById("result-box").textContent = `${engagementRate.toFixed(2)}%`;

        const avatarImg = document.getElementById("avatar");
        if (avatarImg) avatarImg.src = avatarURL;

        // Show results section
        document.getElementById("hidden-section-1").style.display = "block";

        btnText.textContent = "Check";
    } catch (error) {
        console.error(`${error}\nError Status Code: ${error.status}`);
        console.log("Error Handling Is Workinng! I Guess?");
        document.getElementById("btn-1-text").textContent = "Check";
    }
});

// Re-analyze button: resets input and hides results
document.getElementById("reanlyse").onclick = () => {
    document.getElementById("hidden-section-1").style.display = "none";
    document.getElementById("text-input-1").value = "";
};

// Toggle show/hide details for engagement results
document.getElementById("toggle-btn").addEventListener("click", () => {
    const section = document.getElementById("hidden-section-1");
    const btn = document.getElementById("toggle-btn");
    if (section.style.display === "none" || !section.style.display) {
        section.style.display = "block";
        btn.textContent = "Hide Details";
    } else {
        section.style.display = "none";
        btn.textContent = "Show Details";
    }
});


/* ============================
   FAQ Section - Toggle Answers
============================ */

const faqToggles = ["toggle-1", "toggle-2", "toggle-3", "toggle-4"];

faqToggles.forEach(id => {
    const toggleBtn = document.getElementById(id);
    toggleBtn.addEventListener("click", () => {
        const answerId = `answer-${id.split("-")[1]}`;
        const answerSection = document.getElementById(answerId);
        if (answerSection.style.display === "none" || !answerSection.style.display) {
            answerSection.style.display = "block";
            toggleBtn.innerHTML = "&ndash;";
        } else {
            answerSection.style.display = "none";
            toggleBtn.innerHTML = "&plus;";
        }
    });
});

