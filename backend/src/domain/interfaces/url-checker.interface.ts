export interface IUrlChecker {
    check(url: string): Promise<IUrlCheckerResult>;
}

export interface IUrlCheckerResult {
    url: string;
    statusCode: number | null;
    errorMessage: string | null;
}
