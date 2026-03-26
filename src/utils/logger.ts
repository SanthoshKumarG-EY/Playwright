export class Logger {
    static log(message: string) {
        console.log(`[LOG] ${message}`);
    }

    static error(message: string) {
        console.log(`[ERROR] ${message}`);
    }

    static warn(message: string) {
        console.log(`[WARN] ${message}`);
    }
}