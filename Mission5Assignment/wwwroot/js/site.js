// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.
$(document).ready(function () {
    $("#calculateBtn").click(function () {
        const hoursRaw = $("#hoursInput").val();
        const hours = parseFloat(hoursRaw);
        const rate = parseFloat($("#rateInput").val());

        // Clear old messages/output
        $("#hoursError").text("");
        $("#totalOutput").val("");

        // Validation: must be positive number
        if (isNaN(hours) || hours <= 0) {
            $("#hoursError").text("Please enter a positive number of hours.");
            return;
        }

        const total = hours * rate;
        $("#totalOutput").val(total.toFixed(2));
    });
});
