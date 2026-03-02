 $(document).ready(function() {       
            $("#main-title").text("Updated Title with jQuery");
            $(".description").addClass("highlight");
            $("#myLink")
                .attr("href", "https://example.com")
                .attr("target", "_blank");
        });