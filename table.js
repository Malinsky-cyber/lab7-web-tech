function loadData() {
    $.ajax({
        url: 'http://lab.vntu.org/api-server/lab7.php',
        method: 'GET',
        dataType: 'json',
        success: function(data) {
            let tbody = '';
            data.forEach(item => {
                tbody += `<tr><td>${item.name}</td><td>${item.affiliation}</td></tr>`;
            });
            $('#tableBody').html(tbody);
        },
        error: function() {
            $('#tableBody').html('<tr><td colspan="2">Не вдалося завантажити дані</td></tr>');
        }
    });
}

// Оновлення по кнопці
$('#refreshBtn').click(loadData);

// Завантаження при відкритті сторінки
$(document).ready(function() {
    loadData();

    // Сортування по імені
    let ascName = true;
    $('#sortName').click(function() {
        let rows = $('#tableBody tr').get();
        rows.sort((a,b) => {
            let A = $(a).children('td').eq(0).text().toUpperCase();
            let B = $(b).children('td').eq(0).text().toUpperCase();
            return ascName ? (A > B ? 1 : -1) : (A < B ? 1 : -1);
        });
        ascName = !ascName;
        $('#tableBody').append(rows);
    });

    // Сортування по фракції
    let ascAff = true;
    $('#sortAff').click(function() {
        let rows = $('#tableBody tr').get();
        rows.sort((a,b) => {
            let A = $(a).children('td').eq(1).text().toUpperCase();
            let B = $(b).children('td').eq(1).text().toUpperCase();
            return ascAff ? (A > B ? 1 : -1) : (A < B ? 1 : -1);
        });
        ascAff = !ascAff;
        $('#tableBody').append(rows);
    });
});