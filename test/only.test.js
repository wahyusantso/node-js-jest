test('Test 1', () => console.info('Ini test 1'));
test('Test 2', () => console.info('Ini test 2'));
test.only('Test 3', () => console.info('Ini test 3')); //gunakan only untuk menjalankan test yang ditandai, maka yang lainnya akan di abaikan.