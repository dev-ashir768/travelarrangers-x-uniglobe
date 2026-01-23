// Subscription Form JavaScript

$(document).ready(function () {
  // Subscription Form Validation and Submission
  $("#subscription-form").submit(function (e) {
    e.preventDefault();

    // Clear previous messages
    $(".error-message").remove();
    $(".subscription-success").remove();

    let isValid = true;

    // Email validation (required)
    const email = $("#subEmail").val().trim();
    if (email === "") {
      showError("#subEmail", "Email is required");
      isValid = false;
    } else if (!isValidEmail(email)) {
      showError("#subEmail", "Please enter a valid email address");
      isValid = false;
    }

    // Check if at least one group is selected
    const checkedGroups = $('input[name="group[]"]:checked').length;
    if (checkedGroups === 0) {
      showError(".checkbox-list", "Please select at least one group");
      isValid = false;
    }

    // If form is valid, submit
    if (isValid) {
      submitSubscription();
    }
  });

  // Show error message
  function showError(selector, message) {
    const errorHtml = `<span class="error-message" style="color: #ef4444; font-size: 0.875rem; margin-top: 0.25rem; display: block;">${message}</span>`;

    if (selector === ".checkbox-list") {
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

  // Submit Subscription
  function submitSubscription() {
    // Show loading state
    const $submitBtn = $(".btn-subscribe");
    const originalText = $submitBtn.text();
    $submitBtn.text("Submitting...").prop("disabled", true);

    // Collect form data
    const formData = {
      email: $("#subEmail").val(),
      firstName: $("#subFirstName").val(),
      lastName: $("#subLastName").val(),
      company: $("#subCompany").val(),
      groups: [],
    };

    // Get selected groups
    $('input[name="group[]"]:checked').each(function () {
      formData.groups.push($(this).val());
    });

    // Simulate form submission (replace with actual API call)
    setTimeout(function () {
      // Show success message
      const successHtml = `
                <div class="subscription-success show">
                    <i class="fas fa-check-circle"></i>
                    Thank you for subscribing! You will receive our newsletters at ${formData.email}
                </div>
            `;
      $(".subscription-form-container").prepend(successHtml);

      // Reset form
      $("#subscription-form")[0].reset();

      // Reset button
      $submitBtn.text(originalText).prop("disabled", false);

      // Scroll to success message
      $("html, body").animate(
        {
          scrollTop: $(".subscription-success").offset().top - 100,
        },
        500
      );

      // Hide success message after 5 seconds
      setTimeout(function () {
        $(".subscription-success").fadeOut(function () {
          $(this).remove();
        });
      }, 5000);

      // Log form data (for testing)
      console.log("Subscription Data:", formData);

      // Here you would normally send the data to your server
      // Example:
      // $.ajax({
      //     url: '/api/subscribe',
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

  // Real-time email validation
  $("#subEmail").on("blur", function () {
    const $field = $(this);
    const value = $field.val().trim();

    // Remove previous error for this field
    $field.parent().find(".error-message").remove();

    if (value === "") {
      $field.css("border-color", "#ef4444");
    } else if (!isValidEmail(value)) {
      $field.css("border-color", "#ef4444");
      showError("#subEmail", "Please enter a valid email address");
    } else {
      $field.css("border-color", "#10b981");
    }
  });

  // Reset border color on focus
  $("#subscription-form input").on("focus", function () {
    $(this).css("border-color", "#3ab1a7");
    $(this)
      .parent()
      .find(".error-message")
      .fadeOut(function () {
        $(this).remove();
      });
  });

  // Remove error when checkbox is selected
  $('input[name="group[]"]').on("change", function () {
    if ($('input[name="group[]"]:checked').length > 0) {
      $(".checkbox-list")
        .next(".error-message")
        .fadeOut(function () {
          $(this).remove();
        });
    }
  });
});
