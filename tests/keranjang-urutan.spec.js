
// Tugas 1: hapus dari keranjang dan pengurutan produk
import { test, expect } from './fixtures.js';

test.describe('Keranjang & pengurutan', () => {
  test('hapus produk dari keranjang mengubah badge, lalu badge hilang', async ({
    loggedIn, inventoryPage,
  }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.removeFromCart('Sauce Labs Bike Light');
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.removeFromCart('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toBeHidden();
  });

  test('urutkan nama dari Z ke A', async ({ loggedIn, inventoryPage }) => {
    await inventoryPage.sortBy('za');

    await expect(inventoryPage.itemNames.first()).toHaveText(
      'Test.allTheThings() T-Shirt (Red)'
    );

    const nama = await inventoryPage.itemNames.allTextContents();
    expect(nama).toEqual([...nama].sort().reverse());
  });

  test('urutkan harga dari tertinggi ke terendah', async ({
    loggedIn, inventoryPage,
  }) => {
    await inventoryPage.sortBy('hilo');
    await expect(inventoryPage.itemPrices.first()).toHaveText('$49.99');
    const teks = await inventoryPage.itemPrices.allTextContents();
    const harga = teks.map((t) => parseFloat(t.replace('$', '')));
    expect(harga).toEqual([...harga].sort((a, b) => b - a));
  });

});
