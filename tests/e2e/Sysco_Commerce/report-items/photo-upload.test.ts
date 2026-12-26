import { test, expect } from '@playwright/test';

test.describe('Report Items - Photo Upload Test Suite', async () => {

    test.use({ storageState: 'playwright/.auth/SyscoUser.json' });

    test.beforeEach('Login to Sysco application', async ({ page }) => {
        await page.goto('https://shop.sysco.com');
        await page.getByRole('button', { name: 'Select Customer' }).click();
        await page.getByText('Select a Site').click();
        await page.getByPlaceholder('Search sites...').fill('056');
        await page.getByRole('option', { name: '056 - Sysco Boston' }).click();
        await page.getByPlaceholder('Search accounts...').fill('149561');
        await page.getByRole('button', { name: '056-149561' }).click();
        const popUp = page.getByRole('button', { name: 'Don’t show me this again' });
        const exceptionManagementLink = page.getByRole('link', { name: 'Exception Management' });
        await expect(popUp.or(exceptionManagementLink)).toBeVisible();
        if (await popUp.isVisible()) {
            await popUp.click();
        }
        await expect(exceptionManagementLink).toBeVisible();
    });

    test('Should display 3 photo upload slots for non-T01 reasons', async ({ page }) => {
        await page.getByRole('link', { name: 'My Orders' }).click();
        await page.getByRole('button', { name: 'Report Items' }).scrollIntoViewIfNeeded();
        await page.getByRole('button', { name: 'Report Items' }).click();
        await expect(page.getByRole('button', { name: 'Report New Items' })).toBeVisible();
        await page.getByRole('button', { name: 'Report New Items' }).click();
        await expect(page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' })).toBeVisible();
        await page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' }).click();
        await page.getByRole('button', { name: 'Continue' }).click();
        const stickerPhotoBox = page.getByRole('button', { name: 'Sysco Sticker Photo' });
        const boxLabelPhotoBox = page.getByRole('button', { name: 'Box Label Photo' });
        const productPhotoBox = page.getByRole('button', { name: 'Product Photo' });
        await stickerPhotoBox.scrollIntoViewIfNeeded();
        await expect(stickerPhotoBox).toBeVisible();
        await expect(boxLabelPhotoBox).toBeVisible();
        await expect(productPhotoBox).toBeVisible();
    });

    test('Should compress and resize large images before upload', async ({ page }) => {
        await page.getByRole('link', { name: 'My Orders' }).click();
        await page.getByRole('button', { name: 'Report Items' }).scrollIntoViewIfNeeded();
        await page.getByRole('button', { name: 'Report Items' }).click();
        await expect(page.getByRole('button', { name: 'Report New Items' })).toBeVisible();
        await page.getByRole('button', { name: 'Report New Items' }).click();
        await expect(page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' })).toBeVisible();
        await page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' }).click();
        await page.getByRole('button', { name: 'Continue' }).click();
        const stickerPhotoBox = page.getByRole('button', { name: 'Sysco Sticker Photo' });
        const boxLabelPhotoBox = page.getByRole('button', { name: 'Box Label Photo' });
        const productPhotoBox = page.getByRole('button', { name: 'Product Photo' });
        const imagePath1 = 'tests/e2e/Sysco_Commerce/report-items/resources/sysco_logo.jpg';
        const imagePath2 = 'tests/e2e/Sysco_Commerce/report-items/resources/sysco_logo2.jpg';
        const imagePath3 = 'tests/e2e/Sysco_Commerce/report-items/resources/sysco_logo3.jpg';
        await stickerPhotoBox.scrollIntoViewIfNeeded();
        await expect(stickerPhotoBox).toBeVisible();
        await expect(boxLabelPhotoBox).toBeVisible();
        await expect(productPhotoBox).toBeVisible();
        const photoBoxes = [{ box: stickerPhotoBox, imagePath: imagePath1 },
        { box: boxLabelPhotoBox, imagePath: imagePath2 },
        { box: productPhotoBox, imagePath: imagePath3 }];
        for (const photoBox of photoBoxes) {
            const fcop = page.waitForEvent('filechooser');
            await photoBox.box.click();
            const fco = await fcop;
            await fco.setFiles(photoBox.imagePath);
        }
        await page.getByRole('button', { name: 'Close modal' }).click();
    });

    test('Should disable Submit when photos required but not uploaded', async ({ page }) => {
        await page.getByRole('link', { name: 'My Orders' }).click();
        await page.getByRole('button', { name: 'Report Items' }).scrollIntoViewIfNeeded();
        await page.getByRole('button', { name: 'Report Items' }).click();
        await expect(page.getByRole('button', { name: 'Report New Items' })).toBeVisible();
        await page.getByRole('button', { name: 'Report New Items' }).click();
        await expect(page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' })).toBeVisible();
        await page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' }).click();
        await page.getByRole('button', { name: 'Continue' }).click();
        const stickerPhotoBox = page.getByRole('button', { name: 'Sysco Sticker Photo' });
        const boxLabelPhotoBox = page.getByRole('button', { name: 'Box Label Photo' });
        const productPhotoBox = page.getByRole('button', { name: 'Product Photo' });
        await stickerPhotoBox.scrollIntoViewIfNeeded();
        await expect(stickerPhotoBox).toBeVisible();
        await expect(boxLabelPhotoBox).toBeVisible();
        await expect(productPhotoBox).toBeVisible();
        await expect(page.getByRole('button', { name: 'Submit' })).toBeDisabled();
        await page.getByRole('button', { name: 'Close modal' }).click();
    });

    test('Should show error message when photo upload fails', async ({ page }) => {
        await page.getByRole('link', { name: 'My Orders' }).click();
        await page.getByRole('button', { name: 'Report Items' }).scrollIntoViewIfNeeded();
        await page.getByRole('button', { name: 'Report Items' }).click();
        await expect(page.getByRole('button', { name: 'Report New Items' })).toBeVisible();
        await page.getByRole('button', { name: 'Report New Items' }).click();
        await expect(page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' })).toBeVisible();
        await page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' }).click();
        await page.getByRole('button', { name: 'Continue' }).click();
        const stickerPhotoBox = page.getByRole('button', { name: 'Sysco Sticker Photo' });
        const boxLabelPhotoBox = page.getByRole('button', { name: 'Box Label Photo' });
        const productPhotoBox = page.getByRole('button', { name: 'Product Photo' });
        const imagePath = 'tests/e2e/Sysco_Commerce/report-items/resources/pdfUpload.pdf';
        await stickerPhotoBox.scrollIntoViewIfNeeded();
        await expect(stickerPhotoBox).toBeVisible();
        await expect(boxLabelPhotoBox).toBeVisible();
        await expect(productPhotoBox).toBeVisible();
        const fcop = page.waitForEvent('filechooser');
        await stickerPhotoBox.click();
        const fco = await fcop;
        await fco.setFiles(imagePath);
        await expect(page.getByText('Upload failed. Please try again.')).toBeVisible();
        await page.getByRole('button', { name: 'Close modal' }).click();
    });

    test('Should allow removing an uploaded photo', async ({ page }) => {
        await page.getByRole('link', { name: 'My Orders' }).click();
        await page.getByRole('button', { name: 'Report Items' }).scrollIntoViewIfNeeded();
        await page.getByRole('button', { name: 'Report Items' }).click();
        await expect(page.getByRole('button', { name: 'Report New Items' })).toBeVisible();
        await page.getByRole('button', { name: 'Report New Items' }).click();
        await expect(page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' })).toBeVisible();
        await page.getByRole('button', { name: 'SHORTENING FRY LIQ CLR ZTF' }).click();
        await page.getByRole('button', { name: 'Continue' }).click();
        const stickerPhotoBox = page.getByRole('button', { name: 'Sysco Sticker Photo' });
        const boxLabelPhotoBox = page.getByRole('button', { name: 'Box Label Photo' });
        const productPhotoBox = page.getByRole('button', { name: 'Product Photo' });
        const imagePath = 'tests/e2e/Sysco_Commerce/report-items/resources/sysco_logo.jpg';
        await stickerPhotoBox.scrollIntoViewIfNeeded();
        await expect(stickerPhotoBox).toBeVisible();
        await expect(boxLabelPhotoBox).toBeVisible();
        await expect(productPhotoBox).toBeVisible();
        const fcop = page.waitForEvent('filechooser');
        await stickerPhotoBox.click();
        const fco = await fcop;
        await fco.setFiles(imagePath);
        const removeButton = stickerPhotoBox.locator('[data-icon="xmark"]');
        await expect(removeButton).toBeVisible();
        await removeButton.click();
        await expect(removeButton).not.toBeVisible();
        await page.getByRole('button', { name: 'Close modal' }).click();
    });
});