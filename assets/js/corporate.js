// Corporate Travel Page JavaScript

$(document).ready(function () {
  // ==========================================
  // CORPORATE DEMO FORM
  // ==========================================
  $("#corporate-demo-form").submit(function (e) {
    e.preventDefault();

    $(".error-message").remove();
    $(".success-message").remove();

    let isValid = true;

    // Required fields
    const requiredFields = [
      { id: "#demoFirstName", name: "First Name" },
      { id: "#demoLastName", name: "Last Name" },
      { id: "#demoPhone", name: "Phone Number" },
      { id: "#demoEmail", name: "Email Address" },
      { id: "#demoCompany", name: "Company/Website" },
      { id: "#demoProvince", name: "Province/State" },
      { id: "#demoCountry", name: "Country" },
      { id: "#demoRequirements", name: "Online Booking Requirements" },
    ];

    requiredFields.forEach((field) => {
      const value = $(field.id).val().trim();
      if (value === "") {
        showError(field.id, `${field.name} is required`);
        isValid = false;
      }
    });

    // Email validation
    const email = $("#demoEmail").val().trim();
    if (email !== "" && !isValidEmail(email)) {
      showError("#demoEmail", "Please enter a valid email address");
      isValid = false;
    }

    // Phone validation
    const phone = $("#demoPhone").val().trim();
    if (phone !== "" && !isValidPhone(phone)) {
      showError("#demoPhone", "Please enter a valid phone number");
      isValid = false;
    }

    // Check destinations
    const checkedDestinations = $(
      'input[name="demoDestinations[]"]:checked'
    ).length;
    if (checkedDestinations === 0) {
      showError(".destinations-grid", "Please select at least one destination");
      isValid = false;
    }

    if (isValid) {
      submitDemoForm();
    }
  });

  // ==========================================
  // NEWSLETTER FORM
  // ==========================================
  $("#newsletter-form").submit(function (e) {
    e.preventDefault();

    $(".error-message").remove();
    $(".success-message").remove();

    let isValid = true;

    // Required fields
    const firstName = $("#newsFirstName").val().trim();
    const lastName = $("#newsLastName").val().trim();
    const email = $("#newsEmail").val().trim();

    if (firstName === "") {
      showError("#newsFirstName", "First Name is required");
      isValid = false;
    }

    if (lastName === "") {
      showError("#newsLastName", "Last Name is required");
      isValid = false;
    }

    if (email === "") {
      showError("#newsEmail", "Email Address is required");
      isValid = false;
    } else if (!isValidEmail(email)) {
      showError("#newsEmail", "Please enter a valid email address");
      isValid = false;
    }

    if (isValid) {
      submitNewsletterForm();
    }
  });

  // Show error message
  function showError(selector, message) {
    const errorHtml = `<span class="error-message" style="color: #ef4444; font-size: 0.875rem; margin-top: 0.25rem; display: block;">${message}</span>`;

    if (selector === ".destinations-grid") {
      $(selector).after(errorHtml);
    } else {
      $(selector).parent().append(errorHtml);
    }
  }

  // Validate Email
  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  // Validate Phone
  function isValidPhone(phone) {
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    return phoneRegex.test(phone) && phone.replace(/\D/g, "").length >= 10;
  }

  // Submit Demo Form
  function submitDemoForm() {
    const $submitBtn = $("#corporate-demo-form .btn-submit");
    const originalText = $submitBtn.text();
    $submitBtn.text("Submitting...").prop("disabled", true);

    const formData = {
      firstName: $("#demoFirstName").val(),
      lastName: $("#demoLastName").val(),
      phone: $("#demoPhone").val(),
      email: $("#demoEmail").val(),
      company: $("#demoCompany").val(),
      province: $("#demoProvince").val(),
      country: $("#demoCountry").val(),
      requirements: $("#demoRequirements").val(),
      destinations: [],
    };

    $('input[name="demoDestinations[]"]:checked').each(function () {
      formData.destinations.push($(this).val());
    });

    setTimeout(function () {
      const successHtml = `
                <div class="success-message show">
                    <i class="fas fa-check-circle"></i>
                    Thank you! Your request has been submitted. We'll contact you soon.
                </div>
            `;
      $(".form-section").prepend(successHtml);

      $("#corporate-demo-form")[0].reset();
      $submitBtn.text(originalText).prop("disabled", false);

      $("html, body").animate(
        {
          scrollTop: $(".success-message").offset().top - 100,
        },
        500
      );

      setTimeout(function () {
        $(".success-message").fadeOut(function () {
          $(this).remove();
        });
      }, 5000);

      console.log("Demo Form Data:", formData);
    }, 1500);
  }

  // Submit Newsletter Form
  function submitNewsletterForm() {
    const $submitBtn = $("#newsletter-form .btn-submit");
    const originalText = $submitBtn.text();
    $submitBtn.text("Submitting...").prop("disabled", true);

    const formData = {
      firstName: $("#newsFirstName").val(),
      lastName: $("#newsLastName").val(),
      email: $("#newsEmail").val(),
    };

    setTimeout(function () {
      const successHtml = `
                <div class="success-message show">
                    <i class="fas fa-check-circle"></i>
                    Thank you for subscribing to our newsletter!
                </div>
            `;
      $(".newsletter-section").prepend(successHtml);

      $("#newsletter-form")[0].reset();
      $submitBtn.text(originalText).prop("disabled", false);

      $("html, body").animate(
        {
          scrollTop: $(".newsletter-section").offset().top - 100,
        },
        500
      );

      setTimeout(function () {
        $(".success-message").fadeOut(function () {
          $(this).remove();
        });
      }, 5000);

      console.log("Newsletter Form Data:", formData);
    }, 1500);
  }

  // Phone number formatting
  $("#demoPhone").on("input", function () {
    let value = $(this).val().replace(/\D/g, "");
    if (value.length > 0) {
      if (value.length <= 3) {
        value = value;
      } else if (value.length <= 6) {
        value = value.slice(0, 3) + "-" + value.slice(3);
      } else {
        value =
          value.slice(0, 3) +
          "-" +
          value.slice(3, 6) +
          "-" +
          value.slice(6, 10);
      }
    }
    $(this).val(value);
  });

  // Reset on focus
  $("input, select, textarea").on("focus", function () {
    $(this)
      .parent()
      .find(".error-message")
      .fadeOut(function () {
        $(this).remove();
      });
  });
});
