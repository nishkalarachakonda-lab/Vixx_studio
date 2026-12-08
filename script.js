document.addEventListener("DOMContentLoaded", function () {
    // 1. Mobile Navigation Menu Toggle
    const menuToggle = document.getElementById("menu-toggle");
    const mainNav = document.getElementById("main-nav");

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", function () {
            const isOpen = mainNav.classList.toggle("open");
            if (isOpen) {
                menuToggle.setAttribute("aria-expanded", "true");
                menuToggle.textContent = "Close";
            } else {
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.textContent = "Menu";
            }
        });
    }

    // 2. Copy DM Message Helper on Craft Cards
    const copyButtons = document.querySelectorAll(".copy-dm-btn");
    const copyStatus = document.getElementById("copy-status");
    let statusTimer = null;

    function showStatusBanner(message) {
        if (!copyStatus) {
            return;
        }
        copyStatus.textContent = message;
        copyStatus.classList.add("visible");

        if (statusTimer !== null) {
            clearTimeout(statusTimer);
        }

        statusTimer = setTimeout(function () {
            copyStatus.classList.remove("visible");
        }, 4000);
    }

    function copyTextFallback(textToCopy) {
        const tempInput = document.createElement("input");
        tempInput.setAttribute("type", "text");
        tempInput.setAttribute("value", textToCopy);
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        tempInput.remove();
    }

    for (let i = 0; i < copyButtons.length; i++) {
        copyButtons[i].addEventListener("click", function (e) {
            const itemName = e.currentTarget.getAttribute("data-item");
            const dmMessage = "Hi vixx_studio! I would love to claim or customize: " + itemName + ".";

            copyTextFallback(dmMessage);
            showStatusBanner("Copied DM note: \"" + dmMessage + "\" — ready to paste on Instagram!");
        });
    }

    // 3. Custom Inquiry Form Validation & DM Text Builder
    const contactForm = document.getElementById("contact-form");
    const formFeedback = document.getElementById("form-feedback");

    if (contactForm && formFeedback) {
        contactForm.addEventListener("submit", function (e) {
            const nameInput = document.getElementById("customer-name");
            const emailInput = document.getElementById("customer-email");
            const ideaInput = document.getElementById("custom-idea");
            const colorInput = document.getElementById("preferred-color");
            const giftCheckbox = document.getElementById("gift-wrap");

            const customerName = nameInput.value.trim();
            const customerEmail = emailInput.value.trim();
            const customIdea = ideaInput.value.trim();

            if (customerName.length < 2) {
                formFeedback.textContent = "Please enter your name (at least 2 characters).";
                nameInput.focus();
                e.returnValue = false;
                return false;
            }

            if (customerEmail.indexOf("@") === -1 || customerEmail.indexOf(".") === -1) {
                formFeedback.textContent = "Please enter a valid email address.";
                emailInput.focus();
                e.returnValue = false;
                return false;
            }

            if (customIdea.length < 5) {
                formFeedback.textContent = "Please describe your craft idea in at least 5 characters.";
                ideaInput.focus();
                e.returnValue = false;
                return false;
            }

            let selectedCraft = "Custom Craft";
            const craftRadios = document.getElementsByName("craftType");
            for (let j = 0; j < craftRadios.length; j++) {
                if (craftRadios[j].checked) {
                    selectedCraft = craftRadios[j].value;
                    break;
                }
            }

            let giftNoteText = "No gift note";
            if (giftCheckbox && giftCheckbox.checked) {
                giftNoteText = "Include handwritten gift note";
            }

            const preparedDm = "Hi vixx_studio! I'm " + customerName + ". I'd like to inquire about a " + selectedCraft + " (" + customIdea + ", color " + colorInput.value + ", " + giftNoteText + ").";
            copyTextFallback(preparedDm);

            formFeedback.textContent = "Looks great! Your custom DM note has been copied—opening your email app or paste it directly to @vixx_studio on Instagram.";
            showStatusBanner("Custom DM note copied to clipboard!");
            return true;
        });
    }
});
