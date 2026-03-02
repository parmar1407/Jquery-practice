 $(document).ready(function() {           
            $("#toggleBtn").click(function() {
                $(".toggle-content").slideToggle();
            });
            $(".accordion-header").click(function() {
                $(".accordion-content").not($(this).next()).slideUp();
                $(this).next().slideToggle();
            });

        });