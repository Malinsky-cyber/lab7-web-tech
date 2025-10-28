$(document).ready(function() {
    $('#surveyForm').submit(function(e) {
        e.preventDefault();
        $.ajax({
            type: 'POST',
            url: 'submit.php',
            data: $(this).serialize(),
            success: function(response) {
                $('#result').html(response);
                $('#surveyForm')[0].reset();
            },
            error: function(xhr, status, error) {
                $('#result').html('❌ Сталася помилка при надсиланні!<br>Status: ' + status + '<br>Error: ' + error);
            }
        });
    });
});