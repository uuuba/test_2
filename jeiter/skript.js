"use strict";

const car = $('#car');

const txt = $('.txt');

txt.css({
    'border':'solid 2px red', 
    'font-size': '24px'
});

txt.text('Garbuz');

$('body p:first').css('background','green');

$('p').each(function(index){
    $(this).append('<a href="#">LINK</a>');
});

$('#Hello').on('change', function() {
    $('.hi').text(`Hello, ${$(this).val()}`);
});

// Якщо треба активувати на фокус:
// $('#Hello').on('focus', function(){
//     $(this).css('border','solid 2px green');
// });

$('.box').on('click', function(){
    $(this).delay(1000).hide(1000);
});

$('#accordeon').accordion()


const handle = $( "#custom-handle" );
    $( "#slider" ).slider({
      create: function() {
        handle.text( $( this ).slider( "value" ) );
      },
      slide: function( event, ui ) {
        handle.text( ui.value/100 );
        $('circle').css('transform',`scale(${1+ui.value/100})`)
      }
    });