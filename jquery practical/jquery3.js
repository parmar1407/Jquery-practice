 $(document).ready(function() {         
            $("#kit").click(function() {
                $("#box").toggle();
            });
            $("#cat").click(function() {
                $("#box").text("Text Changed!");
            });
                $("#box").hover(
                function() {
                    $(this).css("background-color", "orange");
                },
                function() {
                    $(this).css("background-color", "lightblue");
                }
            );

        });