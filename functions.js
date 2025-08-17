/* ============================
   Language Selector
============================ */

export const MenuBtn = (Btn, Menu) => {
    if (!Btn || !Menu) {
        console.error('An element not found for LangBtn');
        return;
    }
    Btn.addEventListener("click", () => {
        Menu.style.display = Menu.style.display === "block" ? "none" : "block";
    });
}

export const MenuClickOut = (Btn, Menu) => {
    if (!Btn || !Menu) {
        console.error('An element not found for LangClickOut');
        return;
    }
    window.addEventListener("click", (e) => {
        if (!Btn.contains(e.target) && !Menu.contains(e.target)) {
            Menu.style.display = "none";
        }
    });
}

/* ============================
   Side Panel (Slide-in Menu)
============================ */

export const PanelOpenBtn = (panel, overlay, openBtn) => {
    if (!openBtn || !panel || !overlay) {
        console.error('An element not found for PanelOpenBtn');
        return;
    }
    openBtn.addEventListener("click", () => {
        panel.classList.add("open");
        overlay.style.display = "block";
    });
}
    
export const PanelCloseBtn = (panel, overlay, closeBtn) => {
    if (!closeBtn || !panel || !overlay) {
        console.error('An element not found for PanelCloseBtn');
        return;
    }
    closeBtn.addEventListener("click", () => {
        panel.classList.remove("open");
        overlay.style.display = "none";
    });
}

export const PanelClickOut = (panel, overlay, openBtn) => {
    if (!openBtn || !panel || !overlay) {
        console.error('An element not found for PanelClickout');
        return;
    }
    window.addEventListener("click", (e) => {
        if (!openBtn.contains(e.target) && !panel.contains(e.target)) {
            panel.classList.remove("open");
            overlay.style.display = "none";
        }
    });
}

export const SignCheck = (outBtn, inBtn, upBtn, check) => {
    if(check){
        outBtn.style.display = "block";
        upBtn.style.display = "none";
        inBtn.style.display = "none";
    } else {
        outBtn.style.display = "none";
        upBtn.style.display = "block";
        inBtn.style.display = "block";
    }
}

/* ============================
   Backend
============================ */

const backendApiURL = "http://localhost:5500";

try {
    const res = await fetch(backendApiURL, {method: 'GET'});

    if (!res.ok) {
        const error = new Error("Failed to reach the backend API!");
        error.status = res.status;
        throw error;
    }
} catch(error) {
    console.error(`${error}\nError Status Code: ${error.status}`);
    console.log("API Error Handling Is Workinng! I Guess?");
}

export const SignUp = async (FullName, Email, Username, Password) => {
    const sUpApi = `${backendApiURL}/api/v1/auth/sign-up`;
    try {
        const res = await fetch(sUpApi, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                fullName: FullName,
                email: Email,
                username: Username,
                password: Password
            })
        });

        if (!res.ok) {
            const error = new Error("Failed to reach the Sign Up API!");
            error.status = res.status;
            throw error;
        }

        const data = await res.json();
    } catch(error) {
        console.error(`${error}\nError Status Code: ${error.status}`);
        console.log("Sign Up Failed");
    }
}
