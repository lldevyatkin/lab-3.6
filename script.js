$('#sendBtn').on('click', function () {
    const name = $('#name').val().trim();
    const email = $('#email').val().trim();

    // Проверка на пустые поля
    if (!name || !email) {
        $('#result').text('Заполните все поля');
        return;
    }

    // Проверка email
    if (!email.includes('@')) {
        $('#result').text('Введите корректный email');
        return;
    }

    // Блокируем кнопку
    $('#sendBtn').prop('disabled', true);
    $('#result').text('Отправляется...');

    fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            name: name,
            email: email
        })
    })
        .then(function (response) {
            if (!response.ok) {
                throw new Error('Ошибка сервера');
            }
            return response.json();
        })
        .then(function (data) {
            $('#result').text('Отправлено! ID: ' + data.id);
            $('#name').val('');
            $('#email').val('');
        })
        .catch(function () {
            $('#result').text('Ошибка отправки!');
        })
        .finally(function () {
            $('#sendBtn').prop('disabled', false);
        });
});