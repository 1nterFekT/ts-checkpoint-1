var Visa = /** @class */ (function () {
    function Visa() {
        this._country = ["Арстоцка", "Колечия", "Орбистан"][~~(Math.random() * 3)];
        this._isValid = Math.random() < 0.5;
        this._year = ~~(Math.random() * (2050 - 2000) + 2000);
    }
    Object.defineProperty(Visa.prototype, "country", {
        get: function () {
            return this._country;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Visa.prototype, "isValid", {
        get: function () {
            return this._isValid;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Visa.prototype, "year", {
        get: function () {
            return this._year;
        },
        enumerable: false,
        configurable: true
    });
    Visa.prototype.showInfo = function () {
        console.log("\u0421\u0442\u0440\u0430\u043D\u0430: ".concat(this.country), "\n\u041F\u043E\u0434\u0434\u0435\u043B\u043A\u0430: ".concat(this.isValid), "\n\u0413\u043E\u0434 \u0432\u044B\u043F\u0443\u0441\u043A\u0430: ".concat(this.year));
    };
    return Visa;
}());
var BorderGuard = /** @class */ (function () {
    function BorderGuard() {
    }
    BorderGuard.prototype.checkVisa = function (visa) {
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
    };
    return BorderGuard;
}());
function main() {
    var visa1 = new Visa();
    var visa2 = new Visa();
    var visa3 = new Visa();
    var borderGuard = new BorderGuard();
    visa1.showInfo();
    console.log("\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438: ".concat(borderGuard.checkVisa(visa1)));
    visa2.showInfo();
    console.log("\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438: ".concat(borderGuard.checkVisa(visa2)));
    visa3.showInfo();
    console.log("\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438: ".concat(borderGuard.checkVisa(visa3)));
}
main();
