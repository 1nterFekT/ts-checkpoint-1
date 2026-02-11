class Visa {
    private _country: string;
    private _isValid: boolean;
    private _year: number;

    constructor() {
        this._country = ["Арстоцка", "Колечия", "Орбистан"][
            ~~(Math.random() * 3)
        ];
        this._isValid = Math.random() < 0.5;
        this._year = ~~(Math.random() * (2050 - 2000) + 2000);
    }

    get country(): string {
        return this._country;
    }

    get isValid(): boolean {
        return this._isValid;
    }

    get year(): number {
        return this._year;
    }

    public showInfo(): void {
        console.log(
            `Страна: ${this.country}`,
            `\nПодделка: ${this.isValid}`,
            `\nГод выпуска: ${this.year}`,
        );
    }
}

class BorderGuard {
    public checkVisa(visa: Visa): string {
        if (visa.country !== "Арстоцка" && visa.country !== "Орбистан") {
            return "❌ Враждебная страна";
        }

        if (!visa.isValid) {
            return "💥 ПОДДЕЛКА!";
        }

        if (2026 - visa.year > 5 || visa.year > 2026) {
            return "🕓 Неккоректный год выпуска";
        }

        return "✅ Въезд разрешен";
    }
}

function main(): void {
    const visa1 = new Visa();
    const visa2 = new Visa();
    const visa3 = new Visa();

    const borderGuard = new BorderGuard();

    visa1.showInfo();
    console.log(`Результат проверки: ${borderGuard.checkVisa(visa1)}`);
    visa2.showInfo();
    console.log(`Результат проверки: ${borderGuard.checkVisa(visa2)}`);
    visa3.showInfo();
    console.log(`Результат проверки: ${borderGuard.checkVisa(visa3)}`);
}

main();
