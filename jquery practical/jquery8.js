  $(document).ready(function() {
            $('.carousel').slick({
                dots: true,           
                infinite: true,       
                speed: 500,           
                slidesToShow: 2,      
                slidesToScroll: 1,   
                autoplay: true,      
                autoplaySpeed: 2000, 
                arrows: true,        
                responsive: [
                    {
                        breakpoint: 768, 
                        settings: {
                            slidesToShow: 1
                        }
                    }
                ]
            });
        });