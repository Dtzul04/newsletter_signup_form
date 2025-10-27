$(document).ready(function() {
    $('#newsSignup').hide();

    $('#signuplink').click(function(event) {
        $('#newsSignup').slideToggle();

        const symbol = $('#openclose').text();
        if (symbol === '+') {
            $('#openclose').text('-');
        } else {
            $('#openclose').text('+');
        }

        event.preventDefault();
    });

    $('#slogan').hover( 
        function() {
            $(this).fadeOut('normal', 'linear', function() {
                $(this)
                    .text('Hand Picked Just for You')
                    .fadeIn('slow', 'swing');
            });
        },

        function() {
            $(this).fadeOut('fast', 'swing', function() {
                $(this)
                .text('The Power of Flowers')
                .fadeIn('slow', 'linear');
            });
        }
    )

    $('#rose').animate( {
        right: '100px',
        opacity: 1
    },
    2000,
    'swing'
    );  

    $('#newsSignup').submit(function(event) {
    alert('Thank you for registering');

    $('#newsSignup').hide();

    $('#signuplink').fadeTo('slow', 0.3);

    event.preventDefault();
});

});

