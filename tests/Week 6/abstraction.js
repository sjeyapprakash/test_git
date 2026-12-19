"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.upay = exports.UPI = void 0;
var UPI = /** @class */ (function () {
    function UPI() {
    }
    UPI.prototype.pay = function (amount) {
        console.log('pay ${amount} via UPI');
    };
    return UPI;
}());
exports.UPI = UPI;
var CreditCard = /** @class */ (function () {
    function CreditCard() {
    }
    CreditCard.prototype.pay = function (amount) {
        console.log('pay ${amount} via UPI');
    };
    return CreditCard;
}());
var NetBanking = /** @class */ (function () {
    function NetBanking() {
    }
    NetBanking.prototype.pay = function (amount) {
        console.log('pay ${amount} via UPI');
    };
    return NetBanking;
}());
var upay = /** @class */ (function (_super) {
    __extends(upay, _super);
    function upay() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.upi1 = "gpay";
        return _this;
    }
    upay.prototype.pay = function (amount) {
    };
    return upay;
}(UPI));
exports.upay = upay;
