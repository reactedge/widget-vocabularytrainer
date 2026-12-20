import { expect, test as base, type Locator } from '@playwright/test';
import contract from '../public/default.json' with { type: 'json' };

const service = 'https://words.example.test';
const words = [
    { english: 'hello', french: 'bonjour' },
    { english: 'apple', french: 'pomme' },
    { english: 'garden', french: 'jardin' },
];
const introduction = 'Practise everyday French words.';
const pinned = { version: 'v2', cardsPerGame: 3, revealAfterSeconds: null };

type Game = {
    version?: string;
    cardsPerGame: number;
    revealAfterSeconds: number | null;
};

const test = base.extend<{ game: Game; outage: boolean }>({
    game: [pinned, { option: true }],
    outage: [false, { option: true }],
});

let widget: Locator;
let progress: Locator;
let result: Locator;
let front: Locator;
let back: Locator;
let known: Locator;
let learning: Locator;
let requests: string[];

test.beforeEach(async ({ page, game, outage }) => {
    requests = [];
    const data = { title: 'French in %cardsPerGame% cards', description: introduction };
    await page.route('**/default.json*', route => route.fulfill({ json: { ...contract, data, game } }));
    await page.route('**/reactedge-runtime.json*', route => route.fulfill({
        json: { integrations: { vocabularytrainerApi: { baseUrl: service } } },
    }));
    await page.route(`${service}/**`, async route => {
        requests.push(route.request().url());
        if (outage && requests.length === 1) {
            await route.fulfill({ status: 503 });
            return;
        }
        const index = requests.length - 1 - Number(outage);
        await route.fulfill({ json: words[index % words.length] });
    });

    if (game.revealAfterSeconds === null) await page.clock.install();
    await page.goto('/');
    widget = page.locator('vocabularytrainer-widget').first();
    await expect(widget.getByRole('region', { name: 'French in' })).toBeVisible();
    progress = widget.getByRole('region', { name: 'Game progress' });
    result = widget.getByRole('region', { name: 'Game result' });
    front = widget.getByRole('button', { name: 'Reveal translation' });
    back = widget.getByRole('button', { name: 'Hide translation' });
    known = widget.getByRole('button', { name: 'I knew it' });
    learning = widget.getByRole('button', { name: 'I’m learning it' });
});

async function assess(knewWord: boolean) {
    await front.click();
    await (knewWord ? known : learning).click();
}

async function checkProgress(current: number, total: number, score: number) {
    await expect(progress.getByText(`Card ${current} of ${total}`, { exact: true })).toBeVisible();
    await expect(progress.getByText(`Known ${score}`, { exact: true })).toBeVisible();
}

test("Display the game title and introduction when provided in the contract.", async () => {
    await expect(front).toBeVisible();
    await expect(widget.getByRole('heading', { name: 'French in 3 cards' })).toBeVisible();
    await expect(widget.getByText(introduction)).toBeVisible();
});

test.describe('Short game', () => {
    test.use({ game: { ...pinned, cardsPerGame: 2 } });

    test("Allow integrators to configure the number of vocabulary cards per game.", async () => {
        await checkProgress(1, 2, 0);
        await assess(true);
        await checkProgress(2, 2, 1);
        await expect(result).toHaveCount(0);
        await assess(false);
        await expect(result).toContainText('1 / 2');
        expect(requests).toHaveLength(2);
    });
});

test.describe('Level selection', () => {
    test.use({ game: contract.game });

    test("Allow visitors to choose their difficulty level when no vocabulary version is specified in the contract.", async ({ page }) => {
        for (const level of ['Beginner', 'Intermediate', 'Advanced']) {
            await test.step(level, async () => {
                await expect(widget.getByRole('heading', { name: 'Choose your level' })).toBeVisible();
                await expect(front).toHaveCount(0);
                const before = requests.length;
                await widget.getByRole('button', { name: level }).click();
                await expect(progress).toContainText(level);
                expect(requests.slice(before)).toEqual([`${service}/word-route-multi-levels?level=${level.toLowerCase()}`]);
                if (level !== 'Advanced') await page.reload();
            });
        }
    });
});

test("Start the game directly using the vocabulary version defined in the contract when provided.", async () => {
    await expect(front).toContainText('hello');
    await expect(widget.getByRole('heading', { name: 'Choose your level' })).toHaveCount(0);
    expect(requests).toEqual([`${service}/word-route-per-level?version=v2`]);
});

test("Retrieve vocabulary cards from the configured vocabulary service.", async () => {
    await expect(front).toContainText('hello');
    await assess(true);
    await expect(front).toContainText('apple');
    expect(requests).toEqual(Array(2).fill(`${service}/word-route-per-level?version=v2`));
});

test("Display the English word on the front of each card.", async () => {
    for (const word of words) {
        await expect(front.getByText(word.english, { exact: true })).toBeVisible();
        await expect(widget.getByText(word.french, { exact: true })).toBeHidden();
        await assess(false);
    }
});

test("Allow visitors to reveal and hide the French translation by selecting the card.", async () => {
    await front.click();
    await expect(back.getByText('bonjour')).toBeVisible();
    await expect(front).toBeHidden();
    await back.click();
    await expect(front.getByText('hello')).toBeVisible();
    await expect(widget.getByText('bonjour')).toBeHidden();
    await checkProgress(1, 3, 0);
});

test.describe('Timed practice', () => {
    test.use({ game: { cardsPerGame: 3, revealAfterSeconds: 4 } });

    test.beforeEach(async ({ page }) => {
        await page.clock.install({ time: new Date('2026-01-01T12:00:00Z') });
        await page.clock.pauseAt(new Date('2026-01-01T12:01:00Z'));
        await widget.getByRole('button', { name: 'Beginner' }).click();
        await expect(front).toContainText('hello');
    });

    test("Automatically reveal the translation after the number of seconds defined in the contract.", async ({ page }) => {
        await page.clock.runFor(3999);
        await expect(front).toContainText('hello');
        await expect(back).toBeHidden();
        await page.clock.runFor(1);
        await expect(back).toContainText('bonjour');
    });

    test("Display the remaining time before the translation is revealed when the timer is enabled.", async ({ page }) => {
        for (const seconds of [4, 3, 2, 1]) {
            await expect(progress.getByText(`Reveal in ${seconds}s`)).toBeVisible();
            await page.clock.runFor(1000);
        }
        await expect(back).toBeVisible();
        await expect(progress.getByText(/Reveal in/)).toBeHidden();
    });
});

test("Allow visitors to practise without automatic translation reveal when the timer is disabled.", async ({ page }) => {
    await expect(front).toContainText('hello');
    await page.clock.fastForward(60000);
    await expect(front).toContainText('hello');
    await expect(progress.getByText(/Reveal in/)).toBeHidden();
    await front.click();
    await expect(back).toContainText('bonjour');
});

test("Allow visitors to indicate whether they knew the word after revealing its translation.", async () => {
    await expect(front).toBeVisible();
    await expect(known).toBeHidden();
    await expect(learning).toBeHidden();
    await front.click();
    await expect(known).toBeVisible();
    await expect(learning).toBeVisible();
    await known.click();
    await checkProgress(2, 3, 1);
    await assess(false);
    await checkProgress(3, 3, 1);
});

test("Advance to the next vocabulary card after each self-assessment.", async () => {
    await expect(front).toContainText('hello');
    await assess(false);
    await expect(front).toContainText('apple');
    await assess(true);
    await expect(front).toContainText('garden');
});

test("Display the current card number, total number of cards and running score.", async () => {
    await checkProgress(1, 3, 0);
    await assess(true);
    await checkProgress(2, 3, 1);
    await assess(true);
    await checkProgress(3, 3, 2);
});

test("Display the final score when all configured cards have been completed.", async () => {
    await assess(true);
    await assess(false);
    await expect(result).toHaveCount(0);
    await assess(true);
    await expect(result.getByRole('heading', { name: 'Vocabulary achievement' })).toBeVisible();
    await expect(result.getByText('2 / 3')).toBeVisible();
    await expect(progress).toBeHidden();
});

test("Allow visitors to start a new game with their score and progress reset.", async () => {
    for (const answer of [true, false, true]) await assess(answer);
    await result.getByRole('button', { name: 'Play again' }).click();
    await checkProgress(1, 3, 0);
    await expect(front).toBeVisible();
    await expect(result).toBeHidden();
    expect(requests).toEqual(Array(4).fill(`${service}/word-route-per-level?version=v2`));
});

test.describe('Temporary outage', () => {
    test.use({ outage: true, game: { ...contract.game, version: 'v1' } });

    test("Inform visitors when the vocabulary service is unavailable and allow them to retry.", async () => {
        await expect(widget.getByRole('heading', { name: 'Word service is taking a break' })).toBeVisible();
        await expect(widget.getByRole('heading', { name: 'Choose your level' })).toHaveCount(0);
        await widget.getByRole('button', { name: 'Try again' }).click();
        await expect(front).toContainText('hello');
        await checkProgress(1, 10, 0);
        for (let index = 0; index < 10; index += 1) await assess(true);
        await expect(result.getByText('10 / 10')).toBeVisible();
        await result.getByRole('button', { name: 'Play again' }).click();
        await checkProgress(1, 10, 0);
        expect(requests).toEqual(Array(12).fill(`${service}/word-route-per-level?version=v1`));
    });
});
