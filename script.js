$(document).ready(function(){
  $("#loadJoke").click(function(){
    $.ajax({
      url: "jokes.txt", // шлях до файлу з жартами
      type: "GET",
      success: function(data) {
        // розділяємо всі жарти по новому рядку
        const jokes = data.split("\n");
        // обираємо випадковий
        const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
        // вставляємо на сторінку
        $("#joke").html(randomJoke);
      },
      error: function() {
        $("#joke").html("❌ Не вдалося завантажити жарт!");
      }
    });
  });
});