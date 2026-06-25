import { Injectable } from "@nestjs/common";
import { IUrlChecker, IUrlCheckerResult } from "@domain/interfaces/url-checker.interface";

@Injectable()
export class UrlCheckService implements IUrlChecker {
    private readonly timeoutMs = 15_000;

    async check(url: string): Promise<IUrlCheckerResult> {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), this.timeoutMs);
        try {
            const response = await fetch(url, {
                method: 'HEAD',
                redirect: 'follow',
                signal: controller.signal,
            });
            return { url, statusCode: response.status, errorMessage: null };
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Request failed !!!';
            return { url, statusCode: null, errorMessage: message };
        } finally {
            clearTimeout(timeout);
        }
    }
}