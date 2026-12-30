
import { test, expect } from '@playwright/test';

test('GET products returns status 200', async ({ request }) => {
    const response = await request.get(
        '/products'
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(Array.isArray(body.items)).toBe(true);
    expect(body.total).toBeGreaterThan(0);
});

test('POST creates a valid product', async ({ request }) => {

    const product = {
        name: 'Headphones',
        category: 'electronics',
        price: 80,
        stock: 20
    };

    const response = await request.post(
        '/products',
        { data: product }
    );

    expect(response.status()).toBe(201);

    const body = await response.json();

    expect(body.id).toBeDefined();
    expect(body.name).toBe(product.name);
    expect(body.category).toBe(product.category);
    expect(body.price).toBe(product.price);
    expect(body.stock).toBe(product.stock);
});

const invalidPrices = [-1, 0, -80];

for (const price of invalidPrices) {
    test(`POST rejects price ${price}`, async ({ request }) => {

        const response = await request.post(
            '/products',
            {
                data: {
                    name: 'Headphones',
                    category: 'electronics',
                    price: price,
                    stock: 20
                }
            }
        );

        expect(response.status()).toBe(400);

        const body = await response.json();
        expect(body.error).toBe('Invalid price');
    });
}

test('BUG-001 - PATCH rejects negative stock', async ({ request }) => {

    // Arrange: Create a valid product
    const created = await request.post('/products', {
        data: {
            name: 'Keyboard',
            category: 'electronics',
            price: 50,
            stock: 10
        }
    });

    expect(created.status()).toBe(201);

    const product = await created.json();

    try {
        // Act: Attempt an invalid update
        const updated = await request.patch(`/products/${product.id}`, {
            data: { stock: -1 }
        });

        // Assert: Verify the update was rejected
        expect(updated.status()).toBe(400);

        const error = await updated.json();
        expect(error.error).toBe('Invalid stock');

        // Verify that the original stock was preserved
        const response = await request.get(`/products/${product.id}`);
        expect(response.status()).toBe(200);

        const body = await response.json();
        expect(body.stock).toBe(10);

    } finally {
        // Cleanup: Remove test data
        await request.delete(`/products/${product.id}`);
    }
});

test('Complete product CRUD lifecycle', async ({ request }) => {

    // CREATE
    const created = await request.post('/products', {
        data: {
            name: 'Gaming Mouse',
            category: 'electronics',
            price: 60,
            stock: 10
        }
    });

    expect(created.status()).toBe(201);
    const product = await created.json();
    const endpoint = `/products/${product.id}`;

    try {
        // READ
        const retrieved = await request.get(endpoint);
        expect(retrieved.status()).toBe(200);
        expect(await retrieved.json()).toEqual(product);

        // UPDATE
        const updated = await request.patch(endpoint, {
            data: { price: 45, stock: 5 }
        });

        expect(updated.status()).toBe(200);
        const updatedProduct = await updated.json();

        expect(updatedProduct.price).toBe(45);
        expect(updatedProduct.stock).toBe(5);
        expect(updatedProduct.name).toBe(product.name);

        // DELETE
        const deleted = await request.delete(endpoint);
        expect(deleted.status()).toBe(204);

        // VERIFY DELETION
        const verified = await request.get(endpoint);
        expect(verified.status()).toBe(404);

    } finally {
        // Cleanup if an earlier step fails
        await request.delete(endpoint);
    }
});

