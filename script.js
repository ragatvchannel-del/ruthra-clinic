    (function () {
      var menuButton = document.querySelector(".menu-toggle");
      var nav = document.querySelector(".nav-links");
      document.querySelectorAll("[data-load-map]").forEach(function (button) {
        button.addEventListener("click", function () {
          var mapCard = button.closest("[data-map-consent]");
          if (!mapCard) return;
          var frame = document.createElement("iframe");
          frame.className = "map-frame";
          frame.title = "Google Maps listing for Ruthra Clinic in Salem";
          frame.src = button.getAttribute("data-map-src");
          frame.loading = "lazy";
          frame.referrerPolicy = "strict-origin-when-cross-origin";
          frame.allowFullscreen = true;
          mapCard.replaceWith(frame);
        });
      });
      menuButton.addEventListener("click", function () {
        var isOpen = nav.classList.toggle("open");
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
      });
      nav.addEventListener("click", function (event) {
        if (event.target.closest("a")) {
          nav.classList.remove("open");
          menuButton.setAttribute("aria-expanded", "false");
          menuButton.setAttribute("aria-label", "Open navigation menu");
        }
      });
      document.querySelectorAll("[data-treatment]").forEach(function (link) {
        link.addEventListener("click", function () {
          var treatmentField = document.getElementById("patient-treatment");
          if (treatmentField) treatmentField.value = link.getAttribute("data-treatment");
        });
      });
      var treatmentDialog = document.getElementById("treatment-dialog");
      if (treatmentDialog) {
        var treatmentInformation = {
          asthma: {
            about: "Asthma is a chronic respiratory condition that affects the airways. Symptoms and severity can vary from person to person.",
            approach: "Discuss your asthma care plan, evidence, benefits and risks with your clinician. Do not stop or change prescribed inhalers without medical advice.",
            symptoms: ["Shortness of breath", "Wheezing", "Chest tightness", "Cough", "Fatigue"],
            process: ["Review symptoms, triggers and current medicines.", "A clinician assesses the condition and may recommend breathing tests.", "Discuss the diagnosis, care options, benefits and risks.", "Agree on follow-up and an asthma action plan with a qualified clinician."],
            story: "No verified asthma patient story has been supplied for Ruthra Clinic.",
            safety: "Severe or rapidly worsening breathing difficulty is an emergency. Follow your prescribed asthma plan and do not delay urgent care."
          },
          "kidney-stones": {
            about: "Kidney stones are hard deposits that can develop in the urinary tract. Evaluation and care depend on factors such as stone size, location and possible blockage or infection.",
            approach: "The appropriate care depends on clinical evaluation. Confirm which services are available and discuss the evidence, risks and alternatives with a qualified clinician.",
            symptoms: ["Pain in the side, back or lower abdomen", "Blood in the urine", "Pain or changes when urinating", "Nausea or vomiting"],
            process: ["Review symptoms and medical history.", "A clinician may recommend urine tests or imaging.", "Discuss options based on the findings.", "Arrange follow-up or specialist care if needed."],
            story: "No verified kidney-stone patient story has been supplied for Ruthra Clinic.",
            safety: "Seek prompt medical care for fever or chills, severe pain, persistent vomiting, difficulty passing urine or blood in the urine."
          },
          arthritis: {
            about: "Arthritis describes conditions affecting the joints. Pain, swelling and stiffness can have different causes, so an appropriate assessment matters.",
            approach: "Care depends on the type and cause of joint symptoms. Confirm available services and discuss diagnosis, options and risks with a qualified clinician.",
            symptoms: ["Joint pain", "Stiffness", "Swelling", "Reduced movement"],
            process: ["Review symptoms, medical history and daily impact.", "A clinician examines the affected joints and may recommend tests.", "Discuss options for the confirmed diagnosis.", "Review progress and medicines with the treating clinician."],
            story: "No verified arthritis patient story has been supplied for Ruthra Clinic.",
            safety: "A hot, red or suddenly very painful joint, especially with fever, needs prompt medical evaluation. Do not stop prescribed medicines without medical advice."
          },
          piles: {
            about: "Piles, also called haemorrhoids, are swollen veins around the anus or lower rectum. Pain or bleeding can also have other causes.",
            approach: "Rectal symptoms should be assessed before choosing care because bleeding or pain can have causes other than piles. Confirm available services with the hospital.",
            symptoms: ["Bleeding during bowel movements", "Pain or discomfort", "Itching or irritation", "Swelling around the anus"],
            process: ["Discuss symptoms, their duration and relevant history.", "A clinician determines whether an examination or tests are needed.", "Discuss options after the cause is assessed.", "Arrange follow-up if symptoms continue or return."],
            story: "No verified piles patient story has been supplied for Ruthra Clinic.",
            safety: "Seek prompt care for persistent or heavy bleeding, severe pain, dizziness or fainting."
          },
          "skin-diseases": {
            about: "Rashes, itching and other skin changes can have many causes, including infection, allergy and other conditions.",
            approach: "Skin conditions can look alike but need different care. Confirm available services and ask a qualified clinician about diagnosis and safe options.",
            symptoms: ["Rash or redness", "Itching", "Dry or irritated patches", "Changes in skin colour or texture"],
            process: ["Review when symptoms began and how they have changed.", "A clinician examines the skin and may recommend tests.", "Discuss care options for the assessed cause.", "Seek reassessment if symptoms worsen or do not improve."],
            story: "No verified skin-condition patient story has been supplied for Ruthra Clinic.",
            safety: "Seek urgent care for a rapidly spreading rash, blistering, facial swelling or fever. Breathing difficulty is an emergency."
          },
          "hair-problems": {
            about: "Hair loss or scalp symptoms can have different causes and may be temporary or persistent.",
            approach: "The right evaluation depends on the pattern and possible cause. Confirm available services and avoid starting medicines or supplements without professional advice.",
            symptoms: ["Hair shedding or thinning", "Patchy hair loss", "Scalp itching or irritation", "Changes in hair or scalp health"],
            process: ["Discuss when the change began and its pattern.", "A clinician reviews health history, scalp symptoms and medicines.", "Tests may be recommended based on the assessment.", "Discuss appropriate follow-up and options."],
            story: "No verified hair-condition patient story has been supplied for Ruthra Clinic.",
            safety: "Avoid starting supplements or medicines without professional advice. Seek assessment for sudden hair loss or a painful or inflamed scalp."
          },
          infertility: {
            about: "Difficulty conceiving can have multiple causes and may involve either partner. Assessment is tailored to each person's history and circumstances.",
            approach: "Evaluation and care options should be discussed with a qualified clinician. Confirm practitioner credentials, available services and any specialist referrals.",
            symptoms: ["Difficulty conceiving", "Questions about reproductive health or fertility"],
            process: ["Discuss health history and goals for both partners.", "A clinician can recommend appropriate evaluation.", "Review options, risks, benefits and costs.", "Consider specialist referral when appropriate."],
            story: "No verified fertility patient story has been supplied for Ruthra Clinic.",
            safety: "Fertility outcomes vary, and no pregnancy outcome or success rate can be guaranteed. Confirm practitioner credentials and discuss options with a qualified clinician."
          },
          "digestive-problems": {
            about: "Digestive symptoms can have many causes. Persistent, new or worsening symptoms deserve appropriate medical evaluation.",
            approach: "A clinician should assess persistent or worsening digestive symptoms before care is chosen. Confirm available services and ask about appropriate evaluation.",
            symptoms: ["Abdominal discomfort", "Bloating", "Nausea", "Changes in bowel habits"],
            process: ["Review symptoms, timing and medical history.", "A clinician may recommend tests based on the assessment.", "Discuss care options and possible next steps.", "Arrange follow-up if symptoms persist or change."],
            story: "No verified digestive-condition patient story has been supplied for Ruthra Clinic.",
            safety: "Seek prompt medical care for severe or worsening pain, persistent vomiting, blood in vomit or stool, or signs of dehydration."
          }
        };
        var dialogTitle = treatmentDialog.querySelector("#treatment-dialog-title");
        var dialogAbout = treatmentDialog.querySelector("[data-treatment-about]");
        var dialogApproach = treatmentDialog.querySelector("[data-treatment-approach]");
        var dialogSymptoms = treatmentDialog.querySelector("[data-treatment-symptoms]");
        var dialogProcess = treatmentDialog.querySelector("[data-treatment-process]");
        var dialogStory = treatmentDialog.querySelector("[data-treatment-story]");
        var dialogSafety = treatmentDialog.querySelector("[data-treatment-safety]");
        var dialogEnquire = treatmentDialog.querySelector("[data-treatment-enquire]");

        function fillList(list, items) {
          list.textContent = "";
          items.forEach(function (item) {
            var listItem = document.createElement("li");
            listItem.textContent = item;
            list.appendChild(listItem);
          });
        }

        document.querySelectorAll(".treatment-detail summary").forEach(function (summary) {
          summary.setAttribute("aria-haspopup", "dialog");
          summary.setAttribute("aria-controls", "treatment-dialog");
          summary.addEventListener("click", function (event) {
            event.preventDefault();
            var card = summary.closest(".treatment-card");
            var information = card && treatmentInformation[card.id];
            if (!information) return;
            dialogTitle.textContent = card.querySelector("h3").textContent;
            dialogAbout.textContent = information.about;
            dialogApproach.textContent = information.approach;
            dialogStory.textContent = information.story;
            dialogSafety.textContent = information.safety;
            fillList(dialogSymptoms, information.symptoms);
            fillList(dialogProcess, information.process);
            dialogEnquire.href = card.querySelector(".treatment-actions .btn").getAttribute("href");
            treatmentDialog.showModal();
          });
        });
        treatmentDialog.querySelector("[data-treatment-close]").addEventListener("click", function () {
          treatmentDialog.close();
        });
        treatmentDialog.addEventListener("click", function (event) {
          if (event.target === treatmentDialog) treatmentDialog.close();
        });
        treatmentDialog.addEventListener("cancel", function (event) {
          event.preventDefault();
          treatmentDialog.close();
        });
      }
      var treatmentField = document.getElementById("patient-treatment");
      var requestedTreatment = new URLSearchParams(window.location.search).get("service");
      if (treatmentField && requestedTreatment) {
        treatmentField.value = requestedTreatment;
      }
      document.querySelectorAll('input[type="date"]').forEach(function (input) {
        var localDate = new Date();
        localDate.setMinutes(localDate.getMinutes() - localDate.getTimezoneOffset());
        input.min = localDate.toISOString().slice(0, 10);
      });
      function prepareWhatsApp(form, status, getBody, confirmationNote) {
        if (!form || !status) return;
        form.addEventListener("submit", function (event) {
          event.preventDefault();
          if (!form.reportValidity()) return;
          var body = getBody(new FormData(form));
          var link = document.createElement("a");
          link.href = "https://wa.me/919682926829?text=" + encodeURIComponent(body);
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.textContent = "Open WhatsApp message";
          status.textContent = "WhatsApp opens with a draft. Review it and tap Send. " + confirmationNote + " If it did not open, ";
          status.appendChild(link);
          link.click();
        });
      }
      prepareWhatsApp(
        document.getElementById("appointment-form"),
        document.getElementById("appointment-status"),
        function (data) {
          return [
            "Appointment enquiry for Ruthra Clinic",
            "",
            "Patient name: " + data.get("name"),
            "Age: " + data.get("age") + " years",
            "Phone: " + data.get("phone"),
            "WhatsApp number: " + (data.get("whatsapp") || "Not provided"),
            "Treatment area: " + (data.get("treatment") || "Not specified"),
            "Preferred date: " + (data.get("date") || "Not specified"),
            "Preferred time: " + (data.get("time") || "Not specified"),
            "Message: " + (data.get("message") || "None"),
            "",
            "Please contact me to confirm availability."
          ].join("\n");
        },
        "No appointment is confirmed until Ruthra Clinic responds."
      );
      prepareWhatsApp(
        document.getElementById("contact-form"),
        document.getElementById("contact-status"),
        function (data) {
          return [
            "General enquiry for Ruthra Clinic",
            "",
            "Name: " + data.get("name"),
            "Email: " + data.get("email"),
            "Message: " + data.get("message")
          ].join("\n");
        },
        "Ruthra Clinic receives your enquiry only after you send it."
      );
      var productTrack = document.getElementById("product-track");
      var productCartDialog = document.getElementById("product-cart-dialog");
      if (productTrack && productCartDialog) {
        var productCards = Array.prototype.slice.call(productTrack.querySelectorAll(".product-card"));
        var productCart = Object.create(null);
        var cartOpenButton = document.querySelector("[data-cart-open]");
        var cartCount = document.querySelector("[data-cart-count]");
        var cartItems = productCartDialog.querySelector("[data-cart-items]");
        var cartEmpty = productCartDialog.querySelector("[data-cart-empty]");
        var cartWhatsapp = productCartDialog.querySelector("[data-cart-whatsapp]");

        function renderProductCart() {
          var selectedCards = productCards.filter(function (card) {
            return productCart[card.getAttribute("data-product-id")] > 0;
          });
          var quantityTotal = selectedCards.reduce(function (total, card) {
            return total + productCart[card.getAttribute("data-product-id")];
          }, 0);
          cartCount.textContent = String(quantityTotal);
          cartOpenButton.disabled = selectedCards.length === 0;
          cartEmpty.hidden = selectedCards.length > 0;
          cartItems.textContent = "";
          selectedCards.forEach(function (card) {
            var id = card.getAttribute("data-product-id");
            var name = card.getAttribute("data-product-name");
            var quantity = productCart[id];
            var item = document.createElement("li");
            var itemName = document.createElement("span");
            var itemMeta = document.createElement("small");
            var details = document.createElement("span");
            var controls = document.createElement("span");
            var decrease = document.createElement("button");
            var value = document.createElement("span");
            var increase = document.createElement("button");

            item.className = "product-cart-item";
            itemName.className = "product-cart-item-name";
            itemName.textContent = name;
            itemMeta.className = "product-cart-item-meta";
            itemMeta.textContent = "Confirm price and availability with Ruthra Clinic";
            details.appendChild(itemName);
            details.appendChild(itemMeta);
            controls.className = "product-quantity-controls";
            decrease.type = "button";
            decrease.textContent = "-";
            decrease.setAttribute("aria-label", "Remove one " + name);
            decrease.setAttribute("data-cart-decrease", id);
            value.className = "product-quantity-value";
            value.textContent = String(quantity);
            value.setAttribute("aria-label", "Quantity");
            increase.type = "button";
            increase.textContent = "+";
            increase.setAttribute("aria-label", "Add one " + name);
            increase.setAttribute("data-cart-increase", id);
            controls.appendChild(decrease);
            controls.appendChild(value);
            controls.appendChild(increase);
            item.appendChild(details);
            item.appendChild(controls);
            cartItems.appendChild(item);
            var addButton = card.querySelector("[data-cart-add]");
            addButton.textContent = "In cart (" + quantity + ")";
          });
          productCards.forEach(function (card) {
            if (!productCart[card.getAttribute("data-product-id")]) {
              card.querySelector("[data-cart-add]").textContent = "Add to cart";
            }
          });
          var message = [
            "Hello, I would like to enquire about these Buy Herbals listings:",
            selectedCards.map(function (card) {
              var id = card.getAttribute("data-product-id");
              return card.getAttribute("data-product-name") + " - quantity: " + productCart[id];
            }).join("\n"),
            "",
            "Please confirm product details, current prices and availability with Ruthra Clinic. This is only an enquiry; no order is placed."
          ].join("\n");
          cartWhatsapp.href = "https://wa.me/919682926829?text=" + encodeURIComponent(message);
          cartWhatsapp.hidden = selectedCards.length === 0;
        }

        productCards.forEach(function (card) {
          card.querySelector("[data-cart-add]").addEventListener("click", function () {
            var id = card.getAttribute("data-product-id");
            productCart[id] = (productCart[id] || 0) + 1;
            renderProductCart();
          });
        });

        cartItems.addEventListener("click", function (event) {
          var button = event.target.closest("button");
          if (!button) return;
          var id = button.getAttribute("data-cart-increase") || button.getAttribute("data-cart-decrease");
          if (!id) return;
          productCart[id] += button.hasAttribute("data-cart-increase") ? 1 : -1;
          if (productCart[id] <= 0) delete productCart[id];
          renderProductCart();
        });

        cartOpenButton.addEventListener("click", function () {
          productCartDialog.showModal();
        });
        productCartDialog.querySelectorAll("[data-cart-close]").forEach(function (button) {
          button.addEventListener("click", function () {
            productCartDialog.close();
          });
        });
        productCartDialog.addEventListener("click", function (event) {
          if (event.target === productCartDialog) productCartDialog.close();
        });

        var productScrollButtons = document.querySelectorAll("[data-product-scroll]");
        function updateProductScrollButtons() {
          var maxScrollLeft = productTrack.scrollWidth - productTrack.clientWidth;
          productScrollButtons.forEach(function (button) {
            var direction = Number(button.getAttribute("data-product-scroll"));
            button.disabled = direction < 0
              ? productTrack.scrollLeft <= 2
              : productTrack.scrollLeft >= maxScrollLeft - 2;
          });
        }
        productScrollButtons.forEach(function (button) {
          button.addEventListener("click", function () {
            var firstCard = productTrack.querySelector(".product-card");
            var direction = Number(button.getAttribute("data-product-scroll"));
            productTrack.scrollBy({
              left: direction * (firstCard.getBoundingClientRect().width + 18),
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
            });
          });
        });
        productTrack.addEventListener("scroll", updateProductScrollButtons, { passive: true });
        window.addEventListener("resize", updateProductScrollButtons);
        updateProductScrollButtons();
      }
    }());
