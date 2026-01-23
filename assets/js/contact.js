// Contact Form JavaScript

$(document).ready(function () {
  // Form Validation and Submission
  $("#contact-form").submit(function (e) {
    e.preventDefault();

    // Clear previous error messages
    $(".error-message").remove();
    $(".success-message").remove();

    let isValid = true;

    // Get form values
    const firstName = $("#firstName").val().trim();
    const lastName = $("#lastName").val().trim();
    const phone = $("#phone").val().trim();
    const email = $("#email").val().trim();
    const company = $("#company").val().trim();
    const province = $("#province").val();
    const country = $("#country").val();
    const message = $("#message").val().trim();

    // Validate First Name
    if (firstName === "") {
      showError("#firstName", "First name is required");
      isValid = false;
    }

    // Validate Last Name
    if (lastName === "") {
      showError("#lastName", "Last name is required");
      isValid = false;
    }

    // Validate Phone
    if (phone === "") {
      showError("#phone", "Phone number is required");
      isValid = false;
    } else if (!isValidPhone(phone)) {
      showError("#phone", "Please enter a valid phone number");
      isValid = false;
    }

    // Validate Email
    if (email === "") {
      showError("#email", "Email is required");
      isValid = false;
    } else if (!isValidEmail(email)) {
      showError("#email", "Please enter a valid email address");
      isValid = false;
    }

    // Validate Company
    if (company === "") {
      showError("#company", "Company/Website is required");
      isValid = false;
    }

    // Validate Province
    if (province === "") {
      showError("#province", "Please select a province/state");
      isValid = false;
    }

    // Validate Country
    if (country === "") {
      showError("#country", "Please select a country");
      isValid = false;
    }

    // Validate Message
    if (message === "") {
      showError("#message", "Please describe your requirements");
      isValid = false;
    }

    // Check if at least one destination is selected
    const checkedDestinations = $('input[name="destinations"]:checked').length;
    if (checkedDestinations === 0) {
      showError(
        ".checkbox-group",
        "Please select at least one destination",
        true
      );
      isValid = false;
    }

    // If form is valid, submit
    if (isValid) {
      submitForm();
    }
  });

  // Show error message
  function showError(selector, message, isAfter = false) {
    const errorHtml = `<span class="error-message" style="color: #ef4444; font-size: 0.875rem; margin-top: 0.25rem; display: block;">${message}</span>`;

    if (isAfter) {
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

  // Submit Form
  function submitForm() {
    // Show loading state
    const $submitBtn = $(".btn-submit");
    const originalText = $submitBtn.text();
    $submitBtn.text("Sending...").prop("disabled", true);

    // Collect form data
    const formData = {
      firstName: $("#firstName").val(),
      lastName: $("#lastName").val(),
      phone: $("#phone").val(),
      email: $("#email").val(),
      company: $("#company").val(),
      province: $("#province").val(),
      country: $("#country").val(),
      message: $("#message").val(),
      destinations: [],
    };

    // Get selected destinations
    $('input[name="destinations"]:checked').each(function () {
      formData.destinations.push($(this).val());
    });

    // Simulate form submission (replace with actual API call)
    setTimeout(function () {
      // Show success message
      const successHtml = `
                <div class="success-message show">
                    <i class="fas fa-check-circle"></i>
                    Thank you for contacting us! One of our travel experts will reach out to you soon.
                </div>
            `;
      $(".form-container").prepend(successHtml);

      // Reset form
      $("#contact-form")[0].reset();

      // Reset button
      $submitBtn.text(originalText).prop("disabled", false);

      // Scroll to success message
      $("html, body").animate(
        {
          scrollTop: $(".success-message").offset().top - 100,
        },
        500
      );

      // Hide success message after 5 seconds
      setTimeout(function () {
        $(".success-message").fadeOut(function () {
          $(this).remove();
        });
      }, 5000);

      // Log form data (for testing)
      console.log("Form Data:", formData);

      // Here you would normally send the data to your server
      // Example:
      // $.ajax({
      //     url: '/api/contact',
      //     method: 'POST',
      //     data: JSON.stringify(formData),
      //     contentType: 'application/json',
      //     success: function(response) {
      //         // Handle success
      //     },
      //     error: function(error) {
      //         // Handle error
      //     }
      // });
    }, 1500);
  }

  // Real-time validation on blur
  $(
    "#firstName, #lastName, #phone, #email, #company, #province, #country, #message"
  ).on("blur", function () {
    const $field = $(this);
    const value = $field.val().trim();

    // Remove previous error for this field
    $field.parent().find(".error-message").remove();

    // Validate based on field
    if (value === "" && $field.prop("required")) {
      // Field is required and empty
      $field.css("border-color", "#ef4444");
    } else if (
      $field.attr("type") === "email" &&
      value !== "" &&
      !isValidEmail(value)
    ) {
      // Email is invalid
      $field.css("border-color", "#ef4444");
      showError("#" + $field.attr("id"), "Please enter a valid email address");
    } else if (
      $field.attr("type") === "tel" &&
      value !== "" &&
      !isValidPhone(value)
    ) {
      // Phone is invalid
      $field.css("border-color", "#ef4444");
      showError("#" + $field.attr("id"), "Please enter a valid phone number");
    } else {
      // Field is valid
      $field.css("border-color", "#10b981");
    }
  });

  // Reset border color on focus
  $("#contact-form input, #contact-form select, #contact-form textarea").on(
    "focus",
    function () {
      $(this).css("border-color", "#3ab1a7");
      $(this)
        .parent()
        .find(".error-message")
        .fadeOut(function () {
          $(this).remove();
        });
    }
  );

  // Phone number formatting
  $("#phone").on("input", function () {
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
});
