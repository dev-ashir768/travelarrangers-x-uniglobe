// Profile Form JavaScript

$(document).ready(function () {
  // Form Validation and Submission
  $("#profile-form").submit(function (e) {
    e.preventDefault();

    // Clear previous messages
    $(".error-message").remove();
    $(".success-message").remove();

    let isValid = true;

    // Required fields validation
    const requiredFields = [
      { id: "#companyName", name: "Company Name" },
      { id: "#lastName", name: "Last Name" },
      { id: "#firstName", name: "First Name" },
      { id: "#title", name: "Title" },
      { id: "#gender", name: "Gender" },
      { id: "#dobDate", name: "Date of Birth - Date" },
      { id: "#dobMonth", name: "Date of Birth - Month" },
      { id: "#dobYear", name: "Date of Birth - Year" },
      { id: "#cellNumber", name: "Cell Number" },
      { id: "#email", name: "Email Address" },
    ];

    requiredFields.forEach((field) => {
      const value = $(field.id).val().trim();

      if (value === "") {
        showError(field.id, `${field.name} is required`);
        $(field.id).addClass("invalid").removeClass("valid");
        isValid = false;
      } else {
        $(field.id).addClass("valid").removeClass("invalid");
      }
    });

    // Email validation
    const email = $("#email").val().trim();
    if (email !== "" && !isValidEmail(email)) {
      showError("#email", "Please enter a valid email address");
      $("#email").addClass("invalid").removeClass("valid");
      isValid = false;
    }

    // Cell Number validation
    const cellNumber = $("#cellNumber").val().trim();
    if (cellNumber !== "" && !isValidPhone(cellNumber)) {
      showError("#cellNumber", "Please enter a valid phone number");
      $("#cellNumber").addClass("invalid").removeClass("valid");
      isValid = false;
    }

    // Admin Email validation (if provided)
    const adminEmail = $("#adminEmail").val().trim();
    if (adminEmail !== "" && !isValidEmail(adminEmail)) {
      showError("#adminEmail", "Please enter a valid email address");
      $("#adminEmail").addClass("invalid").removeClass("valid");
      isValid = false;
    }

    // Year validation
    const dobYear = $("#dobYear").val().trim();
    if (dobYear !== "") {
      const year = parseInt(dobYear);
      const currentYear = new Date().getFullYear();
      if (year < 1900 || year > currentYear) {
        showError("#dobYear", "Please enter a valid year");
        $("#dobYear").addClass("invalid").removeClass("valid");
        isValid = false;
      }
    }

    // If form is valid, submit
    if (isValid) {
      submitForm();
    } else {
      // Scroll to first error
      $("html, body").animate(
        {
          scrollTop: $(".invalid").first().offset().top - 100,
        },
        500
      );
    }
  });

  // Show error message
  function showError(selector, message) {
    const errorHtml = `<span class="error-message">${message}</span>`;
    $(selector).parent().append(errorHtml);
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
    $submitBtn.addClass("loading").prop("disabled", true);

    // Collect all form data
    const formData = {
      // Personal Information
      companyName: $("#companyName").val(),
      lastName: $("#lastName").val(),
      firstName: $("#firstName").val(),
      middleName: $("#middleName").val(),
      nickname: $("#nickname").val(),
      title: $("#title").val(),
      gender: $("#gender").val(),

      // Date of Birth
      dobDate: $("#dobDate").val(),
      dobMonth: $("#dobMonth").val(),
      dobYear: $("#dobYear").val(),

      // Contact Information
      cellNumber: $("#cellNumber").val(),
      homeTelephone: $("#homeTelephone").val(),
      businessNumber: $("#businessNumber").val(),
      extension: $("#extension").val(),
      email: $("#email").val(),

      // Company Address
      companyAddress: $("#companyAddress").val(),
      companyCity: $("#companyCity").val(),
      companyState: $("#companyState").val(),
      companyPostalCode: $("#companyPostalCode").val(),

      // Home Address
      homeAddress: $("#homeAddress").val(),
      homeCity: $("#homeCity").val(),
      homeState: $("#homeState").val(),
      homePostalCode: $("#homePostalCode").val(),

      // Admin Assistant
      adminName: $("#adminName").val(),
      adminTelephone: $("#adminTelephone").val(),
      adminEmail: $("#adminEmail").val(),

      // Passport Information
      citizenship: $("#citizenship").val(),
      passportExpiry: $("#passportExpiry").val(),
      passportNumber: $("#passportNumber").val(),
      passportIssue: $("#passportIssue").val(),
      nexusNumber: $("#nexusNumber").val(),
      nexusExpiry: $("#nexusExpiry").val(),

      // Preferences
      airlineSeat: getCheckedValues("airlineSeat[]"),
      hotelRoom: getCheckedValues("hotelRoom[]"),
      otherRoomReq: $("#otherRoomReq").val(),
      specialMeals: getCheckedValues("specialMeals[]"),
      otherMealReq: $("#otherMealReq").val(),
      carPref: getCheckedValues("carPref[]"),
      otherCarReq: $("#otherCarReq").val(),

      // Frequent Programs
      airline1: $("#airline1").val(),
      airlineStatus1: $("#airlineStatus1").val(),
      airline2: $("#airline2").val(),
      airlineStatus2: $("#airlineStatus2").val(),
      airline3: $("#airline3").val(),
      airlineStatus3: $("#airlineStatus3").val(),
      airline4: $("#airline4").val(),
      airlineStatus4: $("#airlineStatus4").val(),

      hotel1: $("#hotel1").val(),
      hotel2: $("#hotel2").val(),
      hotel3: $("#hotel3").val(),

      carRental1: $("#carRental1").val(),
      carRental2: $("#carRental2").val(),
      carRental3: $("#carRental3").val(),

      otherInfo: $("#otherInfo").val(),
    };

    // Simulate form submission (replace with actual API call)
    setTimeout(function () {
      // Show success message
      const successHtml = `
                <div class="success-message show">
                    <i class="fas fa-check-circle"></i>
                    Thank you! Your traveler profile has been successfully submitted.
                </div>
            `;
      $(".form-container").prepend(successHtml);

      // Reset form
      $("#profile-form")[0].reset();
      $(".valid, .invalid").removeClass("valid invalid");

      // Reset button
      $submitBtn.removeClass("loading").prop("disabled", false);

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
      console.log("Profile Data:", formData);

      // Here you would normally send the data to your server
      // Example:
      // $.ajax({
      //     url: '/api/profile',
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

  // Get checked checkbox values
  function getCheckedValues(name) {
    const values = [];
    $(`input[name="${name}"]:checked`).each(function () {
      values.push($(this).val());
    });
    return values;
  }

  // Real-time validation on blur
  $("input[required], select[required]").on("blur", function () {
    const $field = $(this);
    const value = $field.val().trim();

    // Remove previous error for this field
    $field.parent().find(".error-message").remove();

    if (value === "") {
      $field.addClass("invalid").removeClass("valid");
    } else if ($field.attr("type") === "email" && !isValidEmail(value)) {
      $field.addClass("invalid").removeClass("valid");
      showError("#" + $field.attr("id"), "Please enter a valid email address");
    } else if ($field.attr("type") === "tel" && !isValidPhone(value)) {
      $field.addClass("invalid").removeClass("valid");
      showError("#" + $field.attr("id"), "Please enter a valid phone number");
    } else {
      $field.addClass("valid").removeClass("invalid");
    }
  });

  // Reset border color on focus
  $("input, select, textarea").on("focus", function () {
    $(this).removeClass("invalid valid");
    $(this)
      .parent()
      .find(".error-message")
      .fadeOut(function () {
        $(this).remove();
      });
  });

  // Phone number formatting
  $("#cellNumber, #homeTelephone, #businessNumber, #adminTelephone").on(
    "input",
    function () {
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
    }
  );

  // Year validation on input
  $("#dobYear").on("input", function () {
    let value = $(this).val().replace(/\D/g, "");
    if (value.length > 4) {
      value = value.slice(0, 4);
    }
    $(this).val(value);
  });

  // Postal code formatting
  $("#companyPostalCode, #homePostalCode").on("input", function () {
    let value = $(this).val().toUpperCase();
    // Canadian postal code format: A1A 1A1
    value = value.replace(/[^A-Z0-9]/g, "");
    if (value.length > 3) {
      value = value.slice(0, 3) + " " + value.slice(3, 6);
    }
    $(this).val(value);
  });
});
