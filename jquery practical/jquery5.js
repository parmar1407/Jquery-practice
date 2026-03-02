   $(document).ready(function() {

            $("#myForm").submit(function(event) {
                event.preventDefault();
                let isValid = true;
                let name = $("#name").val().trim();
                let email = $("#email").val().trim();
                $(".error").hide();
                if (name === "") {
                    $("#nameError").show();
                    isValid = false;
                }
                let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
                if (!emailPattern.test(email)) {
                    $("#emailError").show();
                    isValid = false;
                }
                if (isValid) {

                    $.ajax({
                        url: "https://jsonplaceholder.typicode.com/posts",
                        method: "POST",
                        data: {
                            name: name,
                            email: email
                        },
                        success: function(response) {
                            $("#responseMessage")
                                .html("<p class='success'>Form submitted successfully!</p>");
                            $("#myForm")[0].reset();
                        },
                        error: function() {
                            $("#responseMessage")
                                .html("<p class='error'>Submission failed.</p>");
                        }
                    });

                }

            });

        });