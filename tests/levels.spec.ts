import { expect, test } from '@playwright/test';

test("Vocabulary practice keeps the pinned version through retries, scoring and replay without level selection", async ({ page }) => {
    await page.route('**/default.json', async (route) => {
        const response = await route.fetch();
        const contract = await response.json();
        await route.fulfill({ response, json: { ...contract, game: { ...contract.game, version: 'v1' } } });
    });
    const versionsRequested: (string | null)[] = [];
    await page.route('**/word-route-per-level?version=*', async (route) => {
        versionsRequested.push(new URL(route.request().url()).searchParams.get('version'));
        if (versionsRequested.length === 1) {
            await route.fulfill({ status: 503 });
            return;
        }
        await route.fulfill({ json: { english: 'hello', french: 'bonjour' } });
    });

    await page.goto('/');
    await expect(page.getByRole('button', { name: 'Try again' })).toBeVisible();
    expect(await page.getByRole('heading', { name: 'Choose your level' }).count()).toBe(0);
    await page.getByRole('button', { name: 'Try again' }).click();

    for (let index = 0; index < 10; index += 1) {
        await page.getByRole('button', { name: 'Reveal translation' }).click();
        await page.getByRole('button', { name: 'I knew it' }).click();
    }
    await expect(page.getByRole('heading', { name: 'Vocabulary achievement' })).toBeVisible();
    await expect(page.getByText('10 / 10')).toBeVisible();
    expect(versionsRequested).toEqual(Array(11).fill('v1'));

    await page.getByRole('button', { name: 'Play again' }).click();
    await expect(page.getByRole('region', { name: 'Game progress' })).toContainText('Vocabulary');
    expect(versionsRequested.at(-1)).toBe('v1');
});
