(function () {
  "use strict";

  var form = document.getElementById("registration-form");
  var status = document.getElementById("form-status");
  var fields = Array.prototype.slice.call(form.querySelectorAll("[data-field]"));

  var VALIDATORS = {
    university: function (value) {
      return value ? "" : "Please select your university.";
    },
    institute: function (value) {
      return value ? "" : "Please select your institute.";
    },
    branch: function (value) {
      return value ? "" : "Please select your branch.";
    },
    degree: function (value) {
      return value ? "" : "Please select your degree.";
    },
    cpi: function (value) {
      if (value === "") return "Please enter your average CPI.";
      var number = Number(value);
      if (isNaN(number)) return "Average CPI must be a number.";
      if (number < 0 || number > 10) return "Average CPI must be between 0 and 10.";
      return "";
    },
    experience: function (value) {
      return value ? "" : "Please select your experience.";
    },
    website: function (value) {
      if (value === "") return "Please enter your website or blog.";
      if (!isValidUrl(value)) return "Enter a valid URL, e.g. https://example.com.";
      return "";
    }
  };

  function isValidUrl(value) {
    try {
      var url = new URL(value);
      return url.protocol === "http:" || url.protocol === "https:";
    } catch (error) {
      return false;
    }
  }

  function getInput(field) {
    return field.querySelector("select, input");
  }

  function validateField(field) {
    var input = getInput(field);
    var validator = VALIDATORS[input.name];
    var message = validator ? validator(input.value.trim()) : "";
    var messageNode = field.querySelector(".error-message");

    field.classList.toggle("is-invalid", message !== "");
    field.classList.toggle("is-valid", message === "" && input.value.trim() !== "");
    input.setAttribute("aria-invalid", message !== "" ? "true" : "false");
    messageNode.textContent = message;

    return message === "";
  }

  function validateAll() {
    var valid = true;
    fields.forEach(function (field) {
      if (!validateField(field)) valid = false;
    });
    return valid;
  }

  fields.forEach(function (field) {
    var input = getInput(field);

    input.addEventListener("blur", function () {
      validateField(field);
    });

    input.addEventListener("input", function () {
      if (field.classList.contains("is-invalid")) {
        validateField(field);
      }
    });

    input.addEventListener("change", function () {
      validateField(field);
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!validateAll()) {
      status.textContent = "Please fix the highlighted fields.";
      status.classList.add("is-error");
      var firstInvalid = form.querySelector(".is-invalid select, .is-invalid input");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    status.textContent = "Registration details are valid. Form would be submitted.";
    status.classList.remove("is-error");
  });
})();
