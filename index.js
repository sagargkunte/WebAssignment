      // Navigation
      const sections = {
        home: document.getElementById("home"),
        bio: document.getElementById("bio"),
        resume: document.getElementById("resume"),
      };
      const links = {
        home: document.getElementById("link-home"),
        bio: document.getElementById("link-bio"),
        resume: document.getElementById("link-resume"),
      };

      function showSection(name) {
        Object.keys(sections).forEach((key) => {
          sections[key].classList.toggle("active", key === name);
        });
        Object.keys(links).forEach((key) => {
          links[key].classList.toggle("active", key === name);
        });
      }

      links.home.addEventListener("click", () => showSection("home"));
      links.bio.addEventListener("click", () => showSection("bio"));
      links.resume.addEventListener("click", () => showSection("resume"));

      // Bio-data form
      const form = document.getElementById("bioForm");
      const resultDiv = document.getElementById("result");
      const clearBtn = document.getElementById("clearBtn");

      // Resume elements to update
      const resName = document.getElementById("res-name");
      const resContact = document.getElementById("res-contact");
      const resDob = document.getElementById("res-dob");
      const resGender = document.getElementById("res-gender");

      form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const address = document.getElementById("address").value.trim();
        const dob = document.getElementById("dob").value;
        const gender = document.getElementById("gender").value.trim();

        if (!name || !email) {
          alert("Name and Email are mandatory.");
          return;
        }

        // Update Bio-data display
        resultDiv.innerHTML = `
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Phone:</strong> ${phone || "-"}</p>
                <p><strong>Address:</strong> ${address || "-"}</p>
                <p><strong>Date of Birth:</strong> ${dob || "-"}</p>
                <p><strong>Gender:</strong> ${gender || "-"}</p>
            `;

        // Update Resume header and personal details
        resName.innerText = name;
        resContact.innerText =
          "Email: " +
          email +
          " | Phone: " +
          (phone || "-") +
          " | Address: " +
          (address || "-");
        resDob.innerText = dob || "__________";
        resGender.innerText = gender || "__________";

        // Optionally switch to Resume tab automatically
        showSection("resume");
      });

      clearBtn.addEventListener("click", function () {
        form.reset();
        resultDiv.innerHTML = "<p>No data entered yet.</p>";

        // Reset resume header to defaults
        resName.innerText = "Your Name";
        resContact.innerText =
          "Email: your@email.com | Phone: 1234567890 | Address: Your Address";
        resDob.innerText = "__________";
        resGender.innerText = "__________";
      });
