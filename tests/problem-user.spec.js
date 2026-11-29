import { test, expect, PASSWORD } from './fixtures.js';

// false = mode cari bug (test problem_user akan gagal)
// true  = setelah bug dicatat, supaya pipeline hijau
const TANDAI_BUG_DIKETAHUI = false;

const users = ['standard_user', 'problem_user'];

for (const user of users) {
  test.describe(`Skenario ${user}`, () => {
    test.beforeEach(async ({ loginPage }) => {
      await loginPage.goto();
      await loginPage.login(user, PASSWORD);
    });

    test(`${user}: urutkan harga dari termurah`, async ({ inventoryPage }) => {
      // Diharapkan gagal untuk problem_user: pengurutan tidak bekerja (bug aplikasi, bukan bug test)
      test.fail(TANDAI_BUG_DIKETAHUI && user === 'problem_user',
        'Bug aplikasi: pengurutan harga tidak bekerja pada problem_user');

      await inventoryPage.sortBy('lohi');
      await expect(inventoryPage.itemPrices.first()).toHaveText('$7.99');

      const teks = await inventoryPage.itemPrices.allTextContents();
      const harga = teks.map((t) => parseFloat(t.replace('$', '')));
      expect(harga).toEqual([...harga].sort((a, b) => a - b));
    });

    test(`${user}: isi form checkout sampai Overview`, async ({
      inventoryPage, cartPage, checkoutPage, page,
    }) => {
      // Diharapkan gagal untuk problem_user: form checkout tidak bisa dilanjutkan ke Overview
      test.fail(TANDAI_BUG_DIKETAHUI && user === 'problem_user',
        'Bug aplikasi: form checkout problem_user tidak bisa dilanjutkan ke Overview');

      await inventoryPage.addToCart('Sauce Labs Onesie');
      await inventoryPage.openCart();
      await cartPage.checkout();
      await checkoutPage.fillInformation({
        firstName: 'Budi', lastName: 'Santoso', postalCode: '28711',
      });

    await expect(page).toHaveURL(/checkout-step-two\.html/);
await expect(page.getByTestId('title')).toHaveText('Checkout: Overview');
    });
  });
}