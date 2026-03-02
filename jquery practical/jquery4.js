  $(document).ready(function() {
            $("#call").click(function() {
                $("#box").animate({
                    left: "200px",
                    width: "200px",
                    height: "200px",
                    opacity: 0.5
                }, 1000); // 1 second
            });
            $("#miss").click(function() {
                $("#box").fadeToggle(800);
            });
            $("#wall").click(function() {
                $("#panel").slideToggle(600);
            });

        });