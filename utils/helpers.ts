import { Page } from '@playwright/test';

/**
 * Logger Utility
 * Demonstrates:
 * - Custom logging
 * - Test execution tracking
 */

export class Logger {
  private static logs: string[] = [];

  static info(message: string): void {
    const timestamp = new Date().toISOString();
    const log = `[INFO] ${timestamp}: ${message}`;
    console.log(log);
    this.logs.push(log);
  }

  static error(message: string): void {
    const timestamp = new Date().toISOString();
    const log = `[ERROR] ${timestamp}: ${message}`;
    console.error(log);
    this.logs.push(log);
  }

  static warn(message: string): void {
    const timestamp = new Date().toISOString();
    const log = `[WARN] ${timestamp}: ${message}`;
    console.warn(log);
    this.logs.push(log);
  }

  static getLogs(): string[] {
    return this.logs;
  }

  static clearLogs(): void {
    this.logs = [];
  }
}

/**
 * Screenshot utility
 */
export class ScreenshotHelper {
  static async captureScreenshot(
    page: Page,
    name: string,
    fullPage: boolean = true
  ): Promise<void> {
    const timestamp = Date.now();
    await page.screenshot({
      path: `screenshots/${name}-${timestamp}.png`,
      fullPage
    });
    Logger.info(`Screenshot captured: ${name}-${timestamp}.png`);
  }
}

/**
 * Wait utility
 */
export class WaitHelper {
  static async waitForMilliseconds(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  static async waitForCondition(
    condition: () => Promise<boolean>,
    timeout: number = 10000,
    interval: number = 500
  ): Promise<boolean> {
    const startTime = Date.now();
    while (Date.now() - startTime < timeout) {
      if (await condition()) {
        return true;
      }
      await this.waitForMilliseconds(interval);
    }
    return false;
  }
}

/**
 * Data generator utility
 */
export class DataGenerator {
  static generateRandomEmail(): string {
    const timestamp = Date.now();
    return `user${timestamp}@example.com`;
  }

  static generateRandomString(length: number = 10): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  static generateRandomNumber(min: number = 0, max: number = 100): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  static generateRandomPhoneNumber(): string {
    const areaCode = this.generateRandomNumber(100, 999);
    const firstPart = this.generateRandomNumber(100, 999);
    const secondPart = this.generateRandomNumber(1000, 9999);
    return `${areaCode}-${firstPart}-${secondPart}`;
  }
}

/**
 * URL utility
 */
export class URLHelper {
  static getQueryParam(url: string, param: string): string | null {
    try {
      const urlObj = new URL(url);
      return urlObj.searchParams.get(param);
    } catch {
      return null;
    }
  }

  static buildURL(base: string, params: Record<string, string>): string {
    const url = new URL(base);
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.append(key, value);
    });
    return url.toString();
  }
}