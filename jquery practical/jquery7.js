 $(document).ready(function() {
            $("#date").datepicker({
                dateFormat: "dd-mm-yy",
                minDate: 0,
                maxDate: "+1M",
                showAnim: "slideDown",
                beforeShow: function(input, inst) {
                    setTimeout(function() {
                        inst.dpDiv.addClass("custom-datepicker");
                    }, 0);
                },
                onSelect: function(dateText) {
                    alert("Selected date: " + dateText);
                }
            });
                let cities = [
                "New York",
                "London",
                "Tokyo",
                "Paris",
                "Berlin",
                "Sydney"
            ];

            $("#city").autocomplete({
                source: cities,
                minLength: 2,
                delay: 300,
                select: function(event, ui) {
                    alert("You selected: " + ui.item.value);
                }
            });

        });